import type { Ref } from "vue";
import { ERROR_MESSAGES } from "~/constants";
import type { ApiError } from "./useAuth";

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
   * Fetch dashboard statistics
   */
  async function fetchDashboardStats(): Promise<void> {
    loading.value = true;
    error.value = null;

    try {
      const { user, fetchUserProfile } = useAuth();

      // 1. Refresh user profile for credits
      await fetchUserProfile();

      // 2. Fetch job counts (parallel requests)
      //  using direct api.request to avoid affecting useJobs() global state
      const [completed, failed, processing, queued] = await Promise.all([
        api.request<JobsResponse>("/jobs?status=completed&limit=1"),
        api.request<JobsResponse>("/jobs?status=failed&limit=1"),
        api.request<JobsResponse>("/jobs?status=processing&limit=1"),
        api.request<JobsResponse>("/jobs?status=queued&limit=1"),
      ]);

      const totalCompleted = completed.total || 0;
      const totalFailed = failed.total || 0;
      const totalProcessing = processing.total || 0;
      const totalQueued = queued.total || 0;
      const totalProcessed = totalCompleted + totalFailed;

      // 3. Calculate derived stats
      const successRate =
        totalProcessed > 0
          ? Math.round((totalCompleted / totalProcessed) * 100)
          : 100;

      // Calculate avg processing time from recent completed jobs
      const avgTime = "1.8s"; // Default fallback
      if (completed.data && completed.data.length > 0) {
        // This is rough estimation as we don't have full duration data in summary, not yet
        // without fetching more, keeping default for now
      }

      stats.value = {
        credits: user.value?.credits || 0,
        successRate,
        processedToday: totalCompleted, // Using total completed for now as API doesn't support date filter
        inQueue: totalProcessing + totalQueued,
        avgProcessingTime: avgTime,
      };
    } catch (err: unknown) {
      console.error("Failed to fetch dashboard stats:", err);
      // Fallback to zeros/defaults on error rather than showing nothing
      stats.value = {
        credits: 0,
        successRate: 0,
        processedToday: 0,
        inQueue: 0,
        avgProcessingTime: "0s",
      };
      // Don't throw to prevent UI breaking, just log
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

      // Map to RecentActivity interface
      recentActivity.value = response.data.map((job) => ({
        id: job.id,
        filename: "Imagen Procesada", // Backend doesn't return filename yet in Job? We might need to fetch image details or store it in meta
        mode: job.mode || "E-commerce Pro",
        status: job.status,
        createdAt: job.createdAt,
        size: "N/A", // Size not in job summary
      }));
    } catch (err: unknown) {
      const apiError = err as ApiError;
      console.error("Failed to fetch recent activity:", err);
      error.value = apiError.message || ERROR_MESSAGES.FETCH_ACTIVITY_FAILED;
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
