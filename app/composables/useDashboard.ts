import type { Ref } from "vue";
import { ERROR_MESSAGES } from "~/constants";
import { DEFAULTS } from "~/constants/defaults";
import { mapErrorToUserMessage } from "~/utils/errorMapper";

export interface DashboardStats {
  credits: number;
  successRate: number;
  processedToday: number;
  inQueue: number;
  avgProcessingTime: string;
}

export interface RecentActivity {
  id: string;
  filename: string;
  mode: string;
  status: "completed" | "processing" | "failed" | "queued";
  createdAt: string;
  size: string;
}

interface JobSummary {
  id: string;
  mode?: string;
  originalFilename?: string;
  status: "completed" | "processing" | "failed" | "queued";
  createdAt: string;
}

interface JobsResponse {
  data: JobSummary[];
  total: number;
}

export const useDashboard = () => {
  const api = useApi();

  // State
  const stats: Ref<DashboardStats | null> = useState(
    "dashboard:stats",
    () => null,
  );
  const recentActivity: Ref<RecentActivity[]> = useState(
    "dashboard:recentActivity",
    () => [],
  );
  const loading = ref(false);
  const error: Ref<string | null> = ref(null);

  /**
   * Fetch dashboard statistics (single API call)
   */
  async function fetchDashboardStats(): Promise<void> {
    loading.value = true;
    error.value = null;

    try {
      const { user, fetchUserProfile } = useAuth();

      // 1. Refresh user profile for credits (independent try-catch)
      try {
        await fetchUserProfile();
      } catch (profileErr) {
        console.error(
          "[Dashboard] Failed to refresh user profile:",
          profileErr,
        );
        // We continue to try fetching stats even if profile update failed
      }

      // 2. Fetch job counts in a single API call
      interface DashboardStatsResponse {
        completed: number;
        failed: number;
        processing: number;
        queued: number;
        successRate: number;
        totalProcessed: number;
        inQueue: number;
      }

      const dashboardStats =
        await api.request<DashboardStatsResponse>("/dashboard/stats");

      stats.value = {
        credits: user.value?.credits || 0,
        successRate: dashboardStats.successRate,
        processedToday: dashboardStats.completed,
        inQueue: dashboardStats.inQueue,
        avgProcessingTime: DEFAULTS.AVG_PROCESSING_TIME,
      };
    } catch (err) {
      console.error("[Dashboard] Failed to fetch stats:", err);
      // Only reset if we really have nothing
      if (!stats.value) {
        stats.value = {
          credits: 0,
          successRate: 0,
          processedToday: 0,
          inQueue: 0,
          avgProcessingTime: DEFAULTS.AVG_PROCESSING_TIME,
        };
      }
    } finally {
      loading.value = false;
    }
  }

  /**
   * Fetch recent activity
   */
  async function fetchRecentActivity(): Promise<void> {
    loading.value = true;
    error.value = null;

    try {
      // Fetch latest 5 jobs
      const response = await api.request<JobsResponse>("/jobs?limit=5");

      recentActivity.value = response.data.map((job) => ({
        id: job.id,
        filename: job.originalFilename || DEFAULTS.FILENAME,
        mode: job.mode || DEFAULTS.MODE,
        status: job.status,
        createdAt: job.createdAt,
        size: DEFAULTS.NOT_AVAILABLE,
      }));
    } catch (err) {
      console.error("Failed to fetch recent activity:", err);
      error.value = mapErrorToUserMessage(
        err,
        ERROR_MESSAGES.FETCH_ACTIVITY_FAILED,
      );
    } finally {
      loading.value = false;
    }
  }

  /**
   * Fetch all dashboard data at once
   */
  async function fetchDashboardData(): Promise<void> {
    await Promise.all([fetchDashboardStats(), fetchRecentActivity()]);
  }

  return {
    // State
    stats: readonly(stats),
    recentActivity: readonly(recentActivity),
    loading: readonly(loading),
    error: readonly(error),

    fetchDashboardStats,
    fetchRecentActivity,
    fetchDashboardData,
  };
};
