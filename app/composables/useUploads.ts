import type { Ref } from "vue";
import { ERROR_MESSAGES, UPLOAD_CONFIG } from "~/constants";
import type { ApiError } from "./useAuth";

// ============================================================================
// TYPES & INTERFACES
// ============================================================================

export type ImageKind = "input" | "output" | "thumbnail";

export interface PresignUploadRequest {
  filename: string;
  contentType: string;
  kind: ImageKind;
}

export interface PresignedUrlResponse {
  imageId: string;
  storageKey: string;
  presignedUrl: string;
  expiresIn: number;
  contentType: string;
  generatedAt: string;
}

export interface ImageAsset {
  id: string;
  userId: string;
  storageKey: string;
  url: string;
  kind: ImageKind;
  width: number | null;
  height: number | null;
  sizeBytes: number | null;
  createdAt: string;
}

export interface GalleryQuery {
  kind?: ImageKind;
  limit?: number;
  offset?: number;
}

export interface GalleryResponse {
  data: ImageAsset[];
  total: number;
  limit: number;
  offset: number;
}

export interface UploadProgress {
  loaded: number;
  total: number;
  percentage: number;
}

// ============================================================================
// COMPOSABLE
// ============================================================================

export const useUploads = () => {
  const api = useApi();

  // State
  const uploadProgress: Ref<UploadProgress | null> = useState(
    "uploads:progress",
    () => null,
  );
  const gallery: Ref<ImageAsset[]> = useState("uploads:gallery", () => []);
  const galleryTotal = ref(0);
  const loading = ref(false);
  const error: Ref<string | null> = ref(null);

  // ============================================================================
  // PRIVATE HELPERS
  // ============================================================================

  /**
   * Validate file before upload
   * @private
   */
  const validateFile = (file: File): { valid: boolean; error?: string } => {
    // Check file type
    // @ts-expect-error - File type string vs const tuple mismatch
    if (!UPLOAD_CONFIG.ALLOWED_CONTENT_TYPES.includes(file.type)) {
      return { valid: false, error: ERROR_MESSAGES.INVALID_FILE_TYPE };
    }

    // Check file size
    if (file.size > UPLOAD_CONFIG.MAX_FILE_SIZE) {
      return { valid: false, error: ERROR_MESSAGES.FILE_TOO_LARGE };
    }

    return { valid: true };
  };

  /**
   * Upload file directly to S3 using presigned URL
   * @private
   */
  const uploadToS3 = async (
    presignedUrl: string,
    file: File,
    onProgress?: (progress: UploadProgress) => void,
  ): Promise<void> => {
    return new Promise((resolve, reject) => {
      const xhr = new XMLHttpRequest();

      // Track upload progress
      xhr.upload.addEventListener("progress", (event) => {
        if (event.lengthComputable) {
          const progress: UploadProgress = {
            loaded: event.loaded,
            total: event.total,
            percentage: Math.round((event.loaded / event.total) * 100),
          };

          uploadProgress.value = progress;

          if (onProgress) {
            onProgress(progress);
          }
        }
      });

      xhr.addEventListener("load", () => {
        if (xhr.status === 200) {
          uploadProgress.value = null;
          resolve();
        } else {
          reject(new Error(`Upload failed with status ${xhr.status}`));
        }
      });

      xhr.addEventListener("error", () => {
        reject(new Error("Network error during upload"));
      });

      xhr.addEventListener("abort", () => {
        reject(new Error("Upload aborted"));
      });

      xhr.open("PUT", presignedUrl);
      xhr.setRequestHeader("Content-Type", file.type);
      xhr.send(file);
    });
  };

  // ============================================================================
  // PUBLIC METHODS
  // ============================================================================

  /**
   * Request presigned URL for file upload
   * KISS: Single responsibility - just get the URL
   */
  async function requestPresignedUrl(
    request: PresignUploadRequest,
  ): Promise<PresignedUrlResponse> {
    loading.value = true;
    error.value = null;

    try {
      const response = await api.request<PresignedUrlResponse>(
        "/uploads/presign",
        {
          method: "POST",
          body: request,
        },
      );

      return response;
    } catch (err: unknown) {
      const apiError = err as ApiError;
      error.value = apiError.message || ERROR_MESSAGES.PRESIGN_FAILED;
      throw apiError;
    } finally {
      loading.value = false;
    }
  }

  /**
   * Complete upload workflow: validate → presign → upload to S3
   * DRY: Combines all upload steps in one function
   */
  async function uploadImage(
    file: File,
    kind: ImageKind = "input",
    onProgress?: (progress: UploadProgress) => void,
  ): Promise<{ imageId: string; storageKey: string }> {
    loading.value = true;
    error.value = null;

    try {
      // 1. Validate file
      const validation = validateFile(file);
      if (!validation.valid) {
        throw new Error(validation.error);
      }

      // 2. Request presigned URL
      const presignData = await requestPresignedUrl({
        filename: file.name,
        contentType: file.type,
        kind,
      });

      // 3. Upload to S3
      await uploadToS3(presignData.presignedUrl, file, onProgress);

      return {
        imageId: presignData.imageId,
        storageKey: presignData.storageKey,
      };
    } catch (err: unknown) {
      const apiError = err as ApiError;
      error.value =
        apiError.message ||
        (err as Error).message ||
        ERROR_MESSAGES.UPLOAD_FAILED;
      throw err;
    } finally {
      loading.value = false;
    }
  }

  /**
   * Fetch gallery images with pagination
   * Single Responsibility: Retrieve image list
   */
  async function fetchGallery(
    query: GalleryQuery = {},
  ): Promise<GalleryResponse> {
    loading.value = true;
    error.value = null;

    try {
      // Build query params
      const params = new URLSearchParams();
      if (query.kind) params.append("kind", query.kind);
      params.append("limit", String(query.limit ?? 50));
      params.append("offset", String(query.offset ?? 0));

      const response = await api.request<GalleryResponse>(
        `/uploads/gallery?${params.toString()}`,
      );

      // Update state
      gallery.value = response.data;
      galleryTotal.value = response.total;

      return response;
    } catch (err: unknown) {
      const apiError = err as ApiError;
      error.value = apiError.message || ERROR_MESSAGES.FETCH_GALLERY_FAILED;
      throw apiError;
    } finally {
      loading.value = false;
    }
  }

  /**
   * Get specific image details
   * KISS: Simple fetch by ID
   */
  async function getImage(id: string): Promise<ImageAsset> {
    loading.value = true;
    error.value = null;

    try {
      const response = await api.request<ImageAsset>(`/uploads/gallery/${id}`);
      return response;
    } catch (err: unknown) {
      const apiError = err as ApiError;
      error.value = apiError.message || ERROR_MESSAGES.FETCH_GALLERY_FAILED;
      throw apiError;
    } finally {
      loading.value = false;
    }
  }

  /**
   * Delete image from gallery and S3
   * DRY: Single method handles both backend and state update
   */
  async function deleteImage(id: string): Promise<void> {
    loading.value = true;
    error.value = null;

    try {
      await api.request(`/uploads/gallery/${id}`, {
        method: "DELETE",
      });

      // Update local state (optimistic update)
      gallery.value = gallery.value.filter((img) => img.id !== id);
      galleryTotal.value = Math.max(0, galleryTotal.value - 1);
    } catch (err: unknown) {
      const apiError = err as ApiError;
      error.value = apiError.message || ERROR_MESSAGES.DELETE_FAILED;
      throw apiError;
    } finally {
      loading.value = false;
    }
  }

  /**
   * Clear upload progress
   * Helper for resetting state
   */
  function clearProgress(): void {
    uploadProgress.value = null;
  }

  /**
   * Clear gallery cache
   * Helper for forcing refresh
   */
  function clearGallery(): void {
    gallery.value = [];
    galleryTotal.value = 0;
  }

  // ============================================================================
  // PUBLIC API
  // ============================================================================

  return {
    // State (readonly to prevent external mutations)
    uploadProgress: readonly(uploadProgress),
    gallery: readonly(gallery),
    galleryTotal: readonly(galleryTotal),
    loading: readonly(loading),
    error: readonly(error),

    // Methods
    requestPresignedUrl,
    uploadImage,
    fetchGallery,
    getImage,
    deleteImage,
    clearProgress,
    clearGallery,

    // Utilities
    validateFile,

    // Constants (expose for UI validation)
    ALLOWED_CONTENT_TYPES: UPLOAD_CONFIG.ALLOWED_CONTENT_TYPES,
    MAX_FILE_SIZE: UPLOAD_CONFIG.MAX_FILE_SIZE,
  };
};
