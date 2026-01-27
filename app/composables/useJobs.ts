import type { Ref } from "vue";
import { ERROR_MESSAGES, JOBS_CONFIG } from "~/constants";
import type { ApiError } from "./useAuth";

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

  // State
  const jobs: Ref<Job[]> = useState("jobs:list", () => []);
  const activeJob: Ref<Job | null> = useState("jobs:active", () => null);
  const jobsTotal = ref(0);
  const loading = ref(false);
  const error: Ref<string | null> = ref(null);

  // Polling state
  const pollingIntervals = new Map<string, NodeJS.Timeout>();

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
    } catch (err: unknown) {
      const apiError = err as ApiError;
      // Check for insufficient credits error
      if (
        apiError.message?.toLowerCase().includes("credit") ||
        apiError.message?.toLowerCase().includes("crédito")
      ) {
        error.value = ERROR_MESSAGES.INSUFFICIENT_CREDITS;
      } else {
        error.value = apiError.message || ERROR_MESSAGES.CREATE_JOB_FAILED;
      }
      throw apiError;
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
    } catch (err: unknown) {
      const apiError = err as ApiError;
      error.value = apiError.message || ERROR_MESSAGES.FETCH_JOBS_FAILED;
      throw apiError;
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
    } catch (err: unknown) {
      const apiError = err as ApiError;
      error.value = apiError.message || ERROR_MESSAGES.FETCH_JOB_FAILED;
      throw apiError;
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
    } catch (err: unknown) {
      const apiError = err as ApiError;
      error.value = apiError.message || ERROR_MESSAGES.SEARCH_FAILED;
      throw apiError;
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

      // Stop polling if active
      stopPolling(id);

      // Update local state
      const job = jobs.value.find((j) => j.id === id);
      if (job) {
        job.status = "cancelled";
        updateJobInState(job);
      }

      if (activeJob.value?.id === id) {
        activeJob.value.status = "cancelled";
      }
    } catch (err: unknown) {
      const apiError = err as ApiError;
      error.value = apiError.message || ERROR_MESSAGES.CANCEL_JOB_FAILED;
      throw apiError;
    } finally {
      loading.value = false;
    }
  }

  /**
   * Poll job status until completion
   * Best Practice: Auto-refresh for better UX
   */
  async function pollJobStatus(
    id: string,
    onStatusChange?: (job: Job) => void,
  ): Promise<Job> {
    return new Promise((resolve, reject) => {
      let attempts = 0;

      const poll = async () => {
        try {
          const job = await getJob(id);

          // Notify on status change
          if (onStatusChange) {
            onStatusChange(job);
          }

          // Check if job completed
          if (isTerminalState(job.status)) {
            stopPolling(id);
            resolve(job);
            return;
          }

          // Check max attempts
          attempts++;
          if (attempts >= JOBS_CONFIG.MAX_POLL_ATTEMPTS) {
            stopPolling(id);
            reject(new Error("Job polling timeout"));
            return;
          }
        } catch (err) {
          stopPolling(id);
          reject(err);
        }
      };

      // Start polling
      const interval = setInterval(poll, JOBS_CONFIG.POLL_INTERVAL_MS);
      pollingIntervals.set(id, interval);

      // Initial poll
      poll();
    });
  }

  /**
   * Stop polling for a specific job
   * Helper for cleanup
   */
  function stopPolling(id: string): void {
    const interval = pollingIntervals.get(id);
    if (interval) {
      clearInterval(interval);
      pollingIntervals.delete(id);
    }
  }

  /**
   * Stop all active polling
   * Helper for cleanup on unmount
   */
  function stopAllPolling(): void {
    pollingIntervals.forEach((interval) => clearInterval(interval));
    pollingIntervals.clear();
  }

  /**
   * Clear jobs cache
   * Helper for forcing refresh
   */
  function clearJobs(): void {
    jobs.value = [];
    jobsTotal.value = 0;
    activeJob.value = null;
  }

  // Cleanup on unmount
  onUnmounted(() => {
    stopAllPolling();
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

    // Methods
    createJob,
    fetchJobs,
    getJob,
    searchJobs,
    cancelJob,
    pollJobStatus,
    stopPolling,
    stopAllPolling,
    clearJobs,

    // Utilities
    isTerminalState,

    // Constants
    POLL_INTERVAL_MS: JOBS_CONFIG.POLL_INTERVAL_MS,
    MAX_POLL_ATTEMPTS: JOBS_CONFIG.MAX_POLL_ATTEMPTS,
  };
};
