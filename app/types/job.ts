// Job types matching backend schema
export interface Job {
  id: string;
  userId: string;
  imageId: string | null;
  mode: JobMode;
  status: JobStatus;
  prompt: string | null;
  promptVars: Record<string, unknown> | null;
  meta: Record<string, unknown> | null;
  attempts: number;
  createdAt: string;
  updatedAt: string;
  result?: JobResult;
}

export type JobMode = "e-commerce-pro" | "portrait" | "passport" | "creative";
export type JobStatus = "queued" | "processing" | "completed" | "failed";

export interface JobResult {
  id: string;
  jobId: string;
  imageId: string | null;
  url: string;
  width: number | null;
  height: number | null;
  sizeBytes: number | null;
  metadata: Record<string, unknown> | null;
  createdAt: string;
}

export interface CreateJobRequest {
  imageId: string;
  mode: JobMode;
  prompt?: string;
  promptVars?: Record<string, unknown>;
}

export interface JobListResponse {
  jobs: Job[];
  total: number;
  page: number;
  limit: number;
}
