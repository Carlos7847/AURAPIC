import type { Ref } from "vue";
import { ERROR_MESSAGES } from "~/constants";
import { mapErrorToUserMessage } from "~/utils/errorMapper";
import { isApiError } from "~/types/api";

// ============================================================================
// TYPES & INTERFACES
// ============================================================================

export type JobStatus =
  | "queued"
  | "processing"
  | "completed"
  | "failed"
  | "cancelled";

export interface CreateJobRequest {
  imageId: string;
  mode?: string;
  prompt?: string;
  meta?: Record<string, unknown>;
}

export interface Job {
  id: string;
  userId: string;
  imageId: string;
  status: JobStatus;
  mode?: string;
  prompt?: string;
  originalFilename?: string;
  resultUrl?: string;
  errorMessage?: string;
  createdAt: string;
  updatedAt: string;
  completedAt?: string;
  estimatedCompletionTime?: number;
}

export interface JobsQuery {
  status?: JobStatus;
  limit?: number;
  offset?: number;
}

export interface JobsListResponse {
  data: Job[];
  total: number;
  limit: number;
  offset: number;
}

export interface SearchJobsQuery {
  q: string;
  limit?: number;
}

// ============================================================================
// COMPOSABLE
// ============================================================================

export const useJobs = () => {
  const api = useApi();
  const { jobUpdated, latestJob, connect, disconnect } = useJobNotifications();

  // State
  const jobs: Ref<Job[]> = useState("jobs:list", () => []);
  const activeJob: Ref<Job | null> = useState("jobs:active", () => null);
  const jobsTotal = ref(0);
  const loading = ref(false);
  const error: Ref<string | null> = ref(null);

  // ============================================================================
  // PRIVATE HELPERS
  // ============================================================================

  /**
   * Check if job is in a terminal state
   * @private
   */
  const isTerminalState = (status: JobStatus): boolean => {
    return ["completed", "failed", "cancelled"].includes(status);
  };

  /**
   * Update job in local state
   * @private
   */
  const updateJobInState = (updatedJob: Job): void => {
    const index = jobs.value.findIndex((j) => j.id === updatedJob.id);
    if (index !== -1) {
      jobs.value[index] = updatedJob;
    }

    if (activeJob.value?.id === updatedJob.id) {
      activeJob.value = updatedJob;
    }
  };

  // ============================================================================
  // PUBLIC METHODS
  // ============================================================================

  /**
   * Create a new image processing job
   * Single Responsibility: Create job and deduct credit
   */
  async function createJob(request: CreateJobRequest): Promise<Job> {
    loading.value = true;
    error.value = null;

    try {
      const job = await api.request<Job>("/jobs", {
        method: "POST",
        body: request,
      });

      // Add to local state
      jobs.value.unshift(job);
      activeJob.value = job;

      return job;
    } catch (err) {
      // Check for insufficient credits error
      if (
        isApiError(err) &&
        (err.message?.toLowerCase().includes("credit") ||
          err.message?.toLowerCase().includes("crédito"))
      ) {
        error.value = ERROR_MESSAGES.INSUFFICIENT_CREDITS;
      } else {
        error.value = mapErrorToUserMessage(
          err,
          ERROR_MESSAGES.CREATE_JOB_FAILED,
        );
      }
      throw err;
    } finally {
      loading.value = false;
    }
  }

  /**
   * Fetch list of jobs with optional filters
   * KISS: Simple list retrieval with query params
   */
  async function fetchJobs(query: JobsQuery = {}): Promise<JobsListResponse> {
    loading.value = true;
    error.value = null;

    try {
      // Build query params
      const params = new URLSearchParams();
      if (query.status) params.append("status", query.status);
      params.append("limit", String(query.limit ?? 50));
      params.append("offset", String(query.offset ?? 0));

      const response = await api.request<JobsListResponse>(
        `/jobs?${params.toString()}`,
      );

      // Update state
      jobs.value = response.data;
      jobsTotal.value = response.total;

      return response;
    } catch (err) {
      error.value = mapErrorToUserMessage(
        err,
        ERROR_MESSAGES.FETCH_JOBS_FAILED,
      );
      throw err;
    } finally {
      loading.value = false;
    }
  }

  /**
   * Get specific job by ID
   * Single Responsibility: Retrieve single job
   */
  async function getJob(id: string): Promise<Job> {
    loading.value = true;
    error.value = null;

    try {
      const job = await api.request<Job>(`/jobs/${id}`);

      // Update in state if exists
      updateJobInState(job);

      return job;
    } catch (err) {
      error.value = mapErrorToUserMessage(err, ERROR_MESSAGES.FETCH_JOB_FAILED);
      throw err;
    } finally {
      loading.value = false;
    }
  }

  /**
   * Search jobs using semantic search (vector memory)
   * NEW: Leverages backend's AI-powered search
   */
  async function searchJobs(query: SearchJobsQuery): Promise<Job[]> {
    loading.value = true;
    error.value = null;

    try {
      const params = new URLSearchParams();
      params.append("q", query.q);
      if (query.limit) params.append("limit", String(query.limit));

      const response = await api.request<Job[]>(
        `/jobs/search?${params.toString()}`,
      );

      return response;
    } catch (err) {
      error.value = mapErrorToUserMessage(err, ERROR_MESSAGES.SEARCH_FAILED);
      throw err;
    } finally {
      loading.value = false;
    }
  }

  /**
   * Cancel a job
   * DRY: Handles API call and state update
   */
  async function cancelJob(id: string): Promise<void> {
    loading.value = true;
    error.value = null;

    try {
      await api.request(`/jobs/${id}`, {
        method: "DELETE",
      });

      // Update local state
      const job = jobs.value.find((j) => j.id === id);
      if (job) {
        job.status = "cancelled";
        updateJobInState(job);
      }

      if (activeJob.value?.id === id) {
        activeJob.value.status = "cancelled";
      }
    } catch (err) {
      error.value = mapErrorToUserMessage(
        err,
        ERROR_MESSAGES.CANCEL_JOB_FAILED,
      );
      throw err;
    } finally {
      loading.value = false;
    }
  }

  // ============================================================================
  // WEBSOCKET INTEGRATION
  // ============================================================================

  /**
   * Handle real-time job status updates from WebSocket
   */
  watch(jobUpdated, async () => {
    if (latestJob.value) {
      console.log("[JOBS] WebSocket job update:", latestJob.value);

      // Fetch full job details to get all fields
      try {
        const fullJob = await getJob(latestJob.value.jobId);
        updateJobInState(fullJob);
      } catch (err) {
        console.error("[JOBS] Failed to fetch full job details:", err);
        // Fallback: Update with partial data from WebSocket event
        const partialJob: Job = {
          id: latestJob.value.jobId,
          userId: latestJob.value.userId,
          imageId: "", // Not provided in WS event
          status: latestJob.value.status.toLowerCase() as JobStatus,
          resultUrl: latestJob.value.resultUrl,
          errorMessage: latestJob.value.errorMessage,
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        };
        updateJobInState(partialJob);
      }
    }
  });

  /**
   * Clear jobs cache
   * Helper for forcing refresh
   */
  function clearJobs(): void {
    jobs.value = [];
    jobsTotal.value = 0;
    activeJob.value = null;
  }

  // Connect WebSocket on mount
  onMounted(() => {
    connect();
  });

  // Disconnect WebSocket on unmount
  onUnmounted(() => {
    disconnect();
  });

  // ============================================================================
  // PUBLIC API
  // ============================================================================

  return {
    // State (readonly to prevent external mutations)
    jobs: readonly(jobs),
    activeJob: readonly(activeJob),
    jobsTotal: readonly(jobsTotal),
    loading: readonly(loading),
    error: readonly(error),

    createJob,
    fetchJobs,
    getJob,
    searchJobs,
    cancelJob,
    clearJobs,

    // Utilities
    isTerminalState,
  };
};
