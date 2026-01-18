export const useUpload = () => {
  const { $api } = useApi();
  const config = useRuntimeConfig();
  const { accessToken } = useAuth();

  interface UploadResult {
    id: string;
    url: string;
    storageKey: string;
  }

  interface UploadProgress {
    loaded: number;
    total: number;
    percentage: number;
  }

  // Upload a file with progress tracking
  async function uploadFile(
    file: File,
    onProgress?: (progress: UploadProgress) => void,
  ): Promise<UploadResult> {
    const formData = new FormData();
    formData.append("file", file);

    // Use XMLHttpRequest for progress tracking
    return new Promise((resolve, reject) => {
      const xhr = new XMLHttpRequest();

      xhr.upload.addEventListener("progress", (event) => {
        if (event.lengthComputable && onProgress) {
          onProgress({
            loaded: event.loaded,
            total: event.total,
            percentage: Math.round((event.loaded / event.total) * 100),
          });
        }
      });

      xhr.addEventListener("load", () => {
        if (xhr.status >= 200 && xhr.status < 300) {
          try {
            const response = JSON.parse(xhr.responseText);
            resolve(response);
          } catch {
            reject(new Error("Invalid response"));
          }
        } else {
          reject(new Error(`Upload failed: ${xhr.status}`));
        }
      });

      xhr.addEventListener("error", () => {
        reject(new Error("Upload failed"));
      });

      xhr.open("POST", `${config.public.apiBase}/uploads`);

      if (accessToken.value) {
        xhr.setRequestHeader("Authorization", `Bearer ${accessToken.value}`);
      }

      xhr.send(formData);
    });
  }

  // Validate file before upload
  function validateFile(
    file: File,
    options?: {
      maxSize?: number; // in bytes
      allowedTypes?: string[];
    },
  ): { valid: boolean; error?: string } {
    const maxSize = options?.maxSize ?? 10 * 1024 * 1024; // 10MB default
    const allowedTypes = options?.allowedTypes ?? [
      "image/jpeg",
      "image/png",
      "image/webp",
    ];

    if (!allowedTypes.includes(file.type)) {
      return {
        valid: false,
        error: `Tipo de archivo no permitido. Usa: ${allowedTypes.map((t) => t.split("/")[1]).join(", ")}`,
      };
    }

    if (file.size > maxSize) {
      const maxMB = (maxSize / 1024 / 1024).toFixed(0);
      return {
        valid: false,
        error: `El archivo es muy grande. Máximo: ${maxMB}MB`,
      };
    }

    return { valid: true };
  }

  // Create object URL for preview
  function createPreview(file: File): string {
    return URL.createObjectURL(file);
  }

  // Revoke object URL
  function revokePreview(url: string): void {
    URL.revokeObjectURL(url);
  }

  return {
    uploadFile,
    validateFile,
    createPreview,
    revokePreview,
  };
};
