import type { Job, CreateJobRequest, JobListResponse } from "~/types";

export const useJobs = () => {
  const { $api } = useApi();

  // Create a new job
  async function createJob(request: CreateJobRequest): Promise<Job> {
    return await $api<Job>("/jobs", {
      method: "POST",
      body: request,
    });
  }

  // Get all jobs for current user
  async function getJobs(params?: {
    page?: number;
    limit?: number;
    status?: string;
  }): Promise<JobListResponse> {
    return await $api<JobListResponse>("/jobs", {
      params,
    });
  }

  // Get a single job by ID
  async function getJob(id: string): Promise<Job> {
    return await $api<Job>(`/jobs/${id}`);
  }

  // Delete a job
  async function deleteJob(id: string): Promise<void> {
    await $api(`/jobs/${id}`, {
      method: "DELETE",
    });
  }

  // Retry a failed job
  async function retryJob(id: string): Promise<Job> {
    return await $api<Job>(`/jobs/${id}/retry`, {
      method: "POST",
    });
  }

  return {
    createJob,
    getJobs,
    getJob,
    deleteJob,
    retryJob,
  };
};
