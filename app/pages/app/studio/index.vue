<script setup lang="ts">
import type { Job } from "~/composables/useJobs";

definePageMeta({
  layout: "dashboard",
});

useSeoMeta({
  title: "Estudio — AuraPic",
  robots: "noindex",
});

// Composables
const { uploadImage, validateFile, uploadProgress } = useUploads();
const { createJob } = useJobs();
const { latestJob } = useJobNotifications();
const { fetchUserProfile } = useAuth();

// State
const uploadedFile = ref<File | null>(null);
const uploadedPreview = ref<string | null>(null);
const isProcessing = ref(false);
const processingStatus = ref("");
const processedJob = ref<Job | null>(null);
const currentJobId = ref<string | null>(null);
const error = ref<string | null>(null);
const selectedMode = ref("ECOMMERCE_PRO");

// Config
const modes = [
  {
    id: "ECOMMERCE_PRO",
    name: "E-commerce Pro",
    description:
      "Optimizado para fotos de producto con fondo profesional e iluminación perfecta.",
    icon: "i-lucide-shopping-bag",
    available: true,
  },
  {
    id: "PORTRAIT_PRO",
    name: "Retrato Profesional",
    description: "Para fotos de perfil tipo LinkedIn o corporativas.",
    icon: "i-lucide-user",
    available: false,
    comingSoon: true,
  },
  {
    id: "PASSPORT",
    name: "Foto Carnet/Pasaporte",
    description: "Formato oficial con reglas específicas de tamaño.",
    icon: "i-lucide-id-card",
    available: false,
    comingSoon: true,
  },
];

// Computed
const currentProgress = computed(() => {
  if (uploadProgress.value) {
    return Math.round(uploadProgress.value.percentage * 0.5);
  }
  if (isProcessing.value && !uploadProgress.value) {
    return 75;
  }
  return 0;
});

// Preview Management
const objectUrl = useObjectUrl(uploadedFile);
watch(objectUrl, (url) => {
  uploadedPreview.value = url || null;
});

// Methods
function handleFileSelect(file: File) {
  error.value = null;
  const validation = validateFile(file);

  if (!validation.valid) {
    error.value = validation.error || "Archivo inválido";
    return;
  }
  uploadedFile.value = file;
}

function removeFile() {
  uploadedFile.value = null;
  processedJob.value = null;
  error.value = null;
  isProcessing.value = false;
}

async function startProcessing() {
  if (!uploadedFile.value) return;

  isProcessing.value = true;
  error.value = null;
  processingStatus.value = "Iniciando subida...";

  try {
    const { imageId } = await uploadImage(uploadedFile.value, "input");

    processingStatus.value = "Creando trabajo...";
    const job = await createJob({
      imageId,
      mode: selectedMode.value,
      prompt: "",
    });

    currentJobId.value = job.id;
    processingStatus.value = "Procesando con IA...";
  } catch (err: unknown) {
    const errorObj = err as { message?: string };
    console.error("Processing error:", err);
    error.value = errorObj.message || "Error desconocido al procesar";
    isProcessing.value = false;
    currentJobId.value = null;
  }
}

watch(latestJob, (event) => {
  if (event && event.jobId === currentJobId.value) {
    if (event.status === "COMPLETED") {
      processedJob.value = {
        id: event.jobId,
        userId: event.userId,
        mode: selectedMode.value,
        status: "completed",
        resultUrl: event.resultUrl || "",
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        imageId: "",
      } as Job;

      processingStatus.value = "¡Completado!";
      isProcessing.value = false;
      currentJobId.value = null;
      fetchUserProfile();
    } else if (event.status === "FAILED") {
      error.value = event.errorMessage || "El procesamiento falló";
      isProcessing.value = false;
      currentJobId.value = null;
    }
  }
});

function downloadResult() {
  if (!processedJob.value?.resultUrl) return;
  const link = document.createElement("a");
  link.href = processedJob.value.resultUrl;
  link.target = "_blank";
  link.download = `aurapic-result-${processedJob.value.id}.png`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

function startNewImage() {
  removeFile();
  processingStatus.value = "";
}
</script>

<template>
  <div>
    <div class="max-w-4xl mx-auto">
      <!-- Step indicator -->
      <div class="flex items-center justify-center gap-4 mb-8">
        <div
          class="flex items-center gap-2"
          :class="uploadedFile ? 'text-black' : 'text-gray-400'"
        >
          <div
            class="w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold transition-colors border-2"
            :class="
              uploadedFile
                ? 'bg-black text-white border-black'
                : 'bg-gray-100 text-gray-400 border-gray-300'
            "
          >
            1
          </div>
          <span class="font-bold text-sm uppercase tracking-wide"> Subir </span>
        </div>
        <div class="flex-1 h-0.5 bg-gray-200 max-w-16" />
        <div
          class="flex items-center gap-2"
          :class="
            uploadedFile && !processedJob
              ? 'text-black'
              : processedJob
                ? 'text-black'
                : 'text-gray-400'
          "
        >
          <div
            class="w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold transition-colors border-2"
            :class="
              uploadedFile
                ? 'bg-black text-white border-black'
                : 'bg-gray-100 text-gray-400 border-gray-300'
            "
          >
            2
          </div>
          <span class="font-bold text-sm uppercase tracking-wide">
            Procesar
          </span>
        </div>
        <div class="flex-1 h-0.5 bg-gray-200 max-w-16" />
        <div
          class="flex items-center gap-2"
          :class="processedJob ? 'text-black' : 'text-gray-400'"
        >
          <div
            class="w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold transition-colors border-2"
            :class="
              processedJob
                ? 'bg-black text-white border-black'
                : 'bg-gray-100 text-gray-400 border-gray-300'
            "
          >
            3
          </div>
          <span class="font-bold text-sm uppercase tracking-wide">
            Descargar
          </span>
        </div>
      </div>

      <!-- Error Alert -->
      <UAlert
        v-if="error"
        color="error"
        variant="subtle"
        icon="i-lucide-alert-circle"
        :title="error"
        class="mb-6"
        :close-button="{
          icon: 'i-lucide-x',
          color: 'error',
          variant: 'link',
        }"
        @close="error = null"
      />

      <!-- Step 1: Upload Component -->
      <StudioUpload
        v-if="!uploadedFile"
        :max-size-msg="'Máximo 10MB por archivo.'"
        @select="handleFileSelect"
      />

      <!-- Step 2: Configure & Process -->
      <div v-else-if="!processedJob" class="space-y-6">
        <!-- Preview & Config -->
        <div class="glass-panel p-6 border-2 border-black">
          <div class="flex flex-col md:flex-row items-start gap-8">
            <!-- Image preview -->
            <div class="relative group shrink-0 mx-auto md:mx-0">
              <img
                :src="uploadedPreview!"
                :alt="uploadedFile?.name"
                class="w-64 h-64 object-cover rounded-xl border-2 border-black"
              />
              <button
                class="absolute -top-2 -right-2 w-8 h-8 bg-white border-2 border-black text-black rounded-full flex items-center justify-center hover:bg-red-50 hover:text-red-600 hover:border-red-600 transition-all opacity-0 group-hover:opacity-100"
                @click="removeFile"
              >
                <UIcon name="i-lucide-x" class="w-4 h-4" />
              </button>
            </div>

            <!-- File info & Mode Selector -->
            <div class="flex-1 w-full">
              <div
                class="flex items-center justify-between mb-6 pb-6 border-b-2 border-gray-200"
              >
                <div>
                  <h3
                    class="font-bold text-black text-lg truncate max-w-[200px] md:max-w-xs"
                  >
                    {{ uploadedFile?.name }}
                  </h3>
                  <p class="text-sm text-gray-500 font-medium">
                    {{ (uploadedFile!.size / 1024 / 1024).toFixed(2) }}
                    MB • Listo para procesar
                  </p>
                </div>
                <div class="text-right hidden sm:block">
                  <span
                    class="px-3 py-1 rounded-full bg-green-50 text-green-700 text-xs font-bold border-2 border-green-300 uppercase"
                  >
                    Imagen Detectada
                  </span>
                </div>
              </div>

              <!-- Mode Selector Component -->
              <StudioModeSelector v-model="selectedMode" :modes="modes" />
            </div>
          </div>
        </div>

        <!-- Start Process Button -->
        <div class="flex justify-center pt-4">
          <button
            class="px-8 py-4 rounded-lg font-bold text-sm uppercase tracking-wide transition-all flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
            :class="
              isProcessing
                ? 'bg-gray-200 text-gray-500 border-2 border-gray-300'
                : 'bg-black text-white border-2 border-black hover:bg-gray-800 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:shadow-none hover:translate-x-[2px] hover:translate-y-[2px]'
            "
            :disabled="isProcessing"
            @click="startProcessing"
          >
            <UIcon
              v-if="!isProcessing"
              name="i-lucide-sparkles"
              class="w-5 h-5"
            />
            <UIcon
              v-else
              name="i-lucide-loader-2"
              class="w-5 h-5 animate-spin"
            />
            {{
              isProcessing ? processingStatus : "Procesar Imagen (1 Crédito)"
            }}
          </button>
        </div>

        <!-- Progress Component -->
        <StudioProgress
          v-if="isProcessing"
          :status="processingStatus"
          :progress="currentProgress"
        />
      </div>

      <!-- Step 3: Result Component -->
      <StudioResult
        v-else
        :original-image="uploadedPreview!"
        :result-image="processedJob?.resultUrl || ''"
        :job-id="processedJob?.id || ''"
        @download="downloadResult"
        @reset="startNewImage"
      />
    </div>
  </div>
</template>
