import type { JobStatus } from "~/composables/useJobs";

/**
 * Centralized configuration for job status display
 * Used across dashboard, jobs list, and other components
 */

export interface JobStatusConfig {
  /** Color for UBadge component (Nuxt UI) */
  badgeColor: string;
  /** CSS classes for custom styling */
  cssClasses: string;
  /** Spanish label for display */
  label: string;
  /** Material Symbols icon name */
  icon: string;
}

const JOB_STATUS_MAP: Record<JobStatus | "default", JobStatusConfig> = {
  completed: {
    badgeColor: "success",
    cssClasses: "bg-green-100 text-green-800 border-green-200",
    label: "Completado",
    icon: "i-lucide-check-circle",
  },
  processing: {
    badgeColor: "primary",
    cssClasses: "bg-blue-100 text-blue-800 border-blue-200",
    label: "Procesando",
    icon: "i-lucide-loader-2", // Loader animated usually via class, but base icon is loader-2
  },
  queued: {
    badgeColor: "neutral",
    cssClasses: "bg-yellow-100 text-yellow-800 border-yellow-200",
    label: "En Cola",
    icon: "i-lucide-hourglass",
  },
  failed: {
    badgeColor: "error",
    cssClasses: "bg-red-100 text-red-800 border-red-200",
    label: "Fallido",
    icon: "i-lucide-alert-circle",
  },
  cancelled: {
    badgeColor: "warning",
    cssClasses: "bg-orange-100 text-orange-800 border-orange-200",
    label: "Cancelado",
    icon: "i-lucide-x-circle",
  },
  default: {
    badgeColor: "neutral",
    cssClasses: "bg-gray-100 text-gray-800 border-gray-200",
    label: "Desconocido",
    icon: "i-lucide-help-circle",
  },
};

/**
 * Get full status configuration object
 */
export function getJobStatusConfig(status: string): JobStatusConfig {
  return JOB_STATUS_MAP[status as JobStatus] ?? JOB_STATUS_MAP.default;
}

/**
 * Get badge color for Nuxt UI components
 */
export function getJobStatusColor(status: string): string {
  return getJobStatusConfig(status).badgeColor;
}

/**
 * Get CSS classes for custom styled elements
 */
export function getJobStatusClasses(status: string): string {
  return getJobStatusConfig(status).cssClasses;
}

/**
 * Get localized label
 */
export function getJobStatusLabel(status: string): string {
  return getJobStatusConfig(status).label;
}

/**
 * Get Material Symbols icon name
 */
export function getJobStatusIcon(status: string): string {
  return getJobStatusConfig(status).icon;
}
