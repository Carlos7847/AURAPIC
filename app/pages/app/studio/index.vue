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
// const localePath = useLocalePath();
const { uploadImage, validateFile, uploadProgress } = useUploads();
const { createJob, pollJobStatus } = useJobs();
const { fetchUserProfile } = useAuth(); // To refresh credits after job

// State
const uploadedFile = ref<File | null>(null);
const uploadedPreview = ref<string | null>(null);
const isDragging = ref(false);

// Mode selection
const selectedMode = ref("ECOMMERCE_PRO");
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

// Processing state
const isProcessing = ref(false);
const processingStatus = ref("");
const processedJob = ref<Job | null>(null);
const error = ref<string | null>(null);

// Computed
const currentProgress = computed(() => {
  if (uploadProgress.value) {
    return Math.round(uploadProgress.value.percentage * 0.5); // First 50% is upload
  }
  if (isProcessing.value && !uploadProgress.value) {
    return 75; // Processing state (50-100%)
  }
  return 0;
});

// Methods
function handleFileSelect(event: Event) {
  const input = event.target as HTMLInputElement;
  if (input.files && input.files[0]) {
    setFile(input.files[0]);
  }
}

function handleDrop(event: DragEvent) {
  isDragging.value = false;
  event.preventDefault();
  if (event.dataTransfer?.files && event.dataTransfer.files[0]) {
    setFile(event.dataTransfer.files[0]);
  }
}

// VueUse helper for safe object URL management (handles auto-revoke)
const objectUrl = useObjectUrl(uploadedFile);
watch(objectUrl, (url) => {
  if (url) {
    uploadedPreview.value = url;
  } else {
    uploadedPreview.value = null;
  }
});

function setFile(file: File) {
  error.value = null;

  const validation = validateFile(file);
  if (!validation.valid) {
    error.value = validation.error || "Archivo inválido";
    return;
  }

  uploadedFile.value = file;
  // Preview is handled by watcher
}

function removeFile() {
  uploadedFile.value = null;
  processedJob.value = null;
  error.value = null;
  isProcessing.value = false;
  // Preview cleanup is automatic via VueUse
}

async function startProcessing() {
  if (!uploadedFile.value) return;

  isProcessing.value = true;
  error.value = null;
  processingStatus.value = "Iniciando subida...";

  try {
    // 1. Upload Image
    const { imageId } = await uploadImage(uploadedFile.value, "input");

    // 2. Create Job
    processingStatus.value = "Creando trabajo...";
    const job = await createJob({
      imageId,
      mode: selectedMode.value,
      prompt: "", // Optional for now
    });

    // 3. Poll Status
    processingStatus.value = "Procesando con IA...";
    const completedJob = await pollJobStatus(job.id, (_updatedJob) => {
      // Optional: Update detailed status if backend provides it
    });

    if (completedJob.status === "completed") {
      processedJob.value = completedJob;
      processingStatus.value = "¡Completado!";
      // Refresh user credits
      fetchUserProfile();
    } else {
      throw new Error(completedJob.errorMessage || "El procesamiento falló");
    }
  } catch (err: unknown) {
    const errorObj = err as { message?: string };
    console.error("Processing error:", err);
    error.value = errorObj.message || "Error desconocido al procesar";
  } finally {
    isProcessing.value = false;
  }
}

function downloadResult() {
  if (!processedJob.value?.resultUrl) return;

  // Create a temporary link to download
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
          :class="uploadedFile ? 'text-indigo-400' : 'text-zinc-500'"
        >
          <div
            class="w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium transition-colors"
            :class="
              uploadedFile
                ? 'bg-indigo-500 text-white'
                : 'bg-white/5 text-zinc-500 border border-white/10'
            "
          >
            1
          </div>
          <span class="font-medium text-sm">Subir</span>
        </div>
        <div class="flex-1 h-px bg-white/10 max-w-16" />
        <div
          class="flex items-center gap-2"
          :class="
            uploadedFile && !processedJob
              ? 'text-indigo-400'
              : processedJob
                ? 'text-indigo-400'
                : 'text-zinc-500'
          "
        >
          <div
            class="w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium transition-colors"
            :class="
              uploadedFile
                ? 'bg-indigo-500 text-white'
                : 'bg-white/5 text-zinc-500 border border-white/10'
            "
          >
            2
          </div>
          <span class="font-medium text-sm">Procesar</span>
        </div>
        <div class="flex-1 h-px bg-white/10 max-w-16" />
        <div
          class="flex items-center gap-2"
          :class="processedJob ? 'text-indigo-400' : 'text-zinc-500'"
        >
          <div
            class="w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium transition-colors"
            :class="
              processedJob
                ? 'bg-indigo-500 text-white'
                : 'bg-white/5 text-zinc-500 border border-white/10'
            "
          >
            3
          </div>
          <span class="font-medium text-sm">Descargar</span>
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
        :close-button="{ icon: 'i-lucide-x', color: 'error', variant: 'link' }"
        @close="error = null"
      />

      <!-- Step 1: Upload -->
      <div
        v-if="!uploadedFile"
        class="glass-panel rounded-2xl border-2 border-dashed p-12 text-center transition-all group cursor-pointer"
        :class="
          isDragging
            ? 'border-indigo-500/50 bg-indigo-500/5'
            : 'border-white/10 hover:border-white/20 hover:bg-white/[0.02]'
        "
        @dragover.prevent="isDragging = true"
        @dragleave="isDragging = false"
        @drop="handleDrop"
      >
        <div
          class="w-16 h-16 mx-auto mb-6 bg-indigo-500/10 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300"
        >
          <UIcon name="i-lucide-upload-cloud" class="w-8 h-8 text-indigo-400" />
        </div>
        <h3 class="text-xl font-semibold text-white mb-2">
          Arrastra tu imagen aquí
        </h3>
        <p class="text-zinc-400 mb-8 max-w-sm mx-auto">
          Soporta JPG, PNG y WebP de alta calidad.
          <br />Máximo 10MB por archivo.
        </p>

        <input
          id="file-upload"
          type="file"
          accept="image/*"
          class="hidden"
          @change="handleFileSelect"
        />
        <label for="file-upload">
          <span
            class="btn-primary cursor-pointer px-8 py-3 rounded-xl inline-flex"
          >
            Seleccionar Imagen
          </span>
        </label>
      </div>

      <!-- Step 2: Configure & Process -->
      <div v-else-if="!processedJob" class="space-y-6">
        <!-- Preview -->
        <div class="glass-panel p-6">
          <div class="flex flex-col md:flex-row items-start gap-8">
            <!-- Image preview -->
            <div class="relative group shrink-0 mx-auto md:mx-0">
              <img
                :src="uploadedPreview!"
                :alt="uploadedFile?.name"
                class="w-64 h-64 object-cover rounded-xl border border-white/10 shadow-2xl"
              />
              <button
                class="absolute -top-2 -right-2 w-8 h-8 bg-zinc-900 border border-white/10 text-zinc-400 rounded-full flex items-center justify-center hover:text-white hover:bg-red-500/20 hover:border-red-500/30 transition-all opacity-0 group-hover:opacity-100"
                @click="removeFile"
              >
                <UIcon name="i-lucide-x" class="w-4 h-4" />
              </button>
            </div>

            <!-- File info & Config -->
            <div class="flex-1 w-full">
              <div
                class="flex items-center justify-between mb-6 pb-6 border-b border-white/5"
              >
                <div>
                  <h3
                    class="font-semibold text-white text-lg truncate max-w-[200px] md:max-w-xs"
                  >
                    {{ uploadedFile?.name }}
                  </h3>
                  <p class="text-sm text-zinc-500">
                    {{ (uploadedFile!.size / 1024 / 1024).toFixed(2) }} MB •
                    Listo para procesar
                  </p>
                </div>
                <div class="text-right hidden sm:block">
                  <span
                    class="px-3 py-1 rounded-full bg-indigo-500/10 text-indigo-400 text-xs font-medium border border-indigo-500/20"
                  >
                    Imagen Detectada
                  </span>
                </div>
              </div>

              <!-- Mode selector -->
              <div class="space-y-4">
                <label
                  class="text-sm font-medium text-zinc-300 flex items-center gap-2"
                >
                  <UIcon name="i-lucide-settings-2" class="w-4 h-4" />
                  Modo de Procesamiento
                </label>
                <div class="grid gap-3">
                  <label
                    v-for="mode in modes"
                    :key="mode.id"
                    class="relative flex items-start gap-4 p-4 rounded-xl border transition-all cursor-pointer group"
                    :class="[
                      selectedMode === mode.id && mode.available
                        ? 'bg-indigo-500/10 border-indigo-500/50'
                        : 'bg-white/[0.02] border-white/5 hover:bg-white/[0.04] hover:border-white/10',
                      !mode.available && 'opacity-50 cursor-not-allowed',
                    ]"
                  >
                    <input
                      v-model="selectedMode"
                      type="radio"
                      :value="mode.id"
                      :disabled="!mode.available"
                      class="sr-only"
                    />
                    <div
                      class="w-10 h-10 rounded-lg flex items-center justify-center shrink-0 transition-colors"
                      :class="
                        selectedMode === mode.id && mode.available
                          ? 'bg-indigo-500 text-white shadow-lg shadow-indigo-500/25'
                          : 'bg-white/5 text-zinc-500'
                      "
                    >
                      <UIcon :name="mode.icon" class="w-5 h-5" />
                    </div>
                    <div class="flex-1">
                      <div class="flex items-center gap-2 mb-1">
                        <span class="font-medium text-sm text-white">
                          {{ mode.name }}
                        </span>
                        <span
                          v-if="mode.comingSoon"
                          class="px-2 py-0.5 rounded text-[10px] font-medium bg-amber-500/10 text-amber-500"
                        >
                          Próximamente
                        </span>
                      </div>
                      <p class="text-xs text-zinc-400 leading-relaxed">
                        {{ mode.description }}
                      </p>
                    </div>

                    <div
                      v-if="selectedMode === mode.id && mode.available"
                      class="absolute top-4 right-4"
                    >
                      <UIcon
                        name="i-lucide-check-circle"
                        class="w-5 h-5 text-indigo-400"
                      />
                    </div>
                  </label>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Process button -->
        <div class="flex justify-center pt-4">
          <button
            class="px-8 py-4 rounded-xl font-medium text-white shadow-lg transition-all flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
            :class="
              isProcessing
                ? 'bg-zinc-800'
                : 'bg-gradient-to-r from-indigo-500 to-indigo-600 hover:shadow-indigo-500/25 hover:-translate-y-0.5'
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

        <!-- Processing progress -->
        <div v-if="isProcessing" class="glass-panel p-6 animate-pulse-glow">
          <div class="flex items-center gap-4 mb-4">
            <div
              class="w-10 h-10 bg-indigo-500/10 rounded-full flex items-center justify-center"
            >
              <UIcon
                name="i-lucide-cpu"
                class="w-5 h-5 text-indigo-400 animate-pulse"
              />
            </div>
            <div class="flex-1">
              <p class="font-medium text-white mb-1">
                {{ processingStatus }}
              </p>
              <p class="text-sm text-zinc-500">
                {{ currentProgress }}% completado
              </p>
            </div>
          </div>
          <div class="w-full h-1.5 bg-zinc-800 rounded-full overflow-hidden">
            <div
              class="h-full bg-gradient-to-r from-indigo-500 to-cyan-400 transition-all duration-300"
              :style="{ width: `${currentProgress}%` }"
            />
          </div>
        </div>
      </div>

      <!-- Step 3: Result -->
      <div v-else class="space-y-6">
        <div class="glass-panel p-8 text-center relative overflow-hidden">
          <div
            class="absolute inset-0 bg-gradient-to-b from-green-500/5 to-transparent pointer-events-none"
          />

          <div
            class="inline-flex items-center justify-center w-12 h-12 rounded-full bg-green-500/10 mb-6 ring-1 ring-green-500/20"
          >
            <UIcon name="i-lucide-check" class="w-6 h-6 text-green-500" />
          </div>

          <h2 class="text-2xl font-bold text-white mb-8">
            ¡Resultados Listos!
          </h2>

          <!-- Before/After comparison -->
          <div class="grid md:grid-cols-2 gap-8 max-w-2xl mx-auto mb-8">
            <div class="group">
              <div class="mb-3 flex items-center justify-center gap-2">
                <span
                  class="text-xs font-medium text-zinc-500 uppercase tracking-wider"
                  >Original</span
                >
              </div>
              <div
                class="relative rounded-2xl overflow-hidden border border-white/10 aspect-square bg-zinc-900/50"
              >
                <img
                  :src="uploadedPreview!"
                  alt="Original"
                  class="w-full h-full object-contain p-4 group-hover:scale-105 transition-transform duration-500"
                />
              </div>
            </div>

            <div class="group">
              <div class="mb-3 flex items-center justify-center gap-2">
                <span
                  class="text-xs font-medium text-indigo-400 uppercase tracking-wider"
                  >AuraPic AI</span
                >
                <UIcon
                  name="i-lucide-sparkles"
                  class="w-3 h-3 text-indigo-400"
                />
              </div>
              <div
                class="relative rounded-2xl overflow-hidden border border-indigo-500/30 aspect-square bg-gradient-to-br from-indigo-500/5 to-violet-500/5 shadow-2xl shadow-indigo-500/10"
              >
                <div
                  class="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20"
                />
                <img
                  :src="processedJob?.resultUrl || ''"
                  alt="Resultado"
                  class="w-full h-full object-contain p-4 relative z-10 group-hover:scale-105 transition-transform duration-500"
                />
              </div>
            </div>
          </div>

          <!-- Actions -->
          <div class="flex flex-col sm:flex-row justify-center gap-4">
            <button
              class="px-8 py-3 rounded-xl font-medium text-white shadow-lg bg-gradient-to-r from-indigo-500 to-indigo-600 hover:shadow-indigo-500/25 hover:-translate-y-0.5 transition-all flex items-center justify-center gap-2"
              @click="downloadResult"
            >
              <UIcon name="i-lucide-download" class="w-5 h-5" />
              Descargar HD
            </button>

            <button
              class="px-8 py-3 rounded-xl font-medium text-zinc-300 border border-white/10 hover:bg-white/5 hover:text-white transition-all flex items-center justify-center gap-2"
              @click="startNewImage"
            >
              <UIcon name="i-lucide-refresh-ccw" class="w-4 h-4" />
              Procesar Otra
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
