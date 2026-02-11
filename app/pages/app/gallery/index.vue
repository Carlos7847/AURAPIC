<script setup lang="ts">
import type { Job } from "~/composables/useJobs";

definePageMeta({
  layout: "dashboard",
});

useSeoMeta({
  title: "Galería",
  robots: "noindex",
});

const localePath = useLocalePath();
const { jobs, fetchJobs, searchJobs, cancelJob, loading } = useJobs();

// Filter state
const statusFilter = ref("all");
const sortBy = ref("newest");
const searchQuery = ref("");

// Search logic
const handleSearch = useDebounceFn(async () => {
  if (!searchQuery.value.trim()) {
    await fetchJobs({ limit: 100 });
    return;
  }

  // Use vector search if query exists
  await searchJobs({
    q: searchQuery.value,
    limit: 100,
  });
}, 500);

function clearSearch() {
  searchQuery.value = "";
  fetchJobs({ limit: 100 });
}

// Initial fetch
onMounted(() => {
  fetchJobs({ limit: 100 });
});

// Filtered and sorted images (mapped from Jobs)
const filteredImages = computed(() => {
  let items = [...jobs.value];

  // Filter by status
  if (statusFilter.value !== "all") {
    items = items.filter((job) => job.status === statusFilter.value);
  }

  // Sort
  if (sortBy.value === "newest") {
    items.sort(
      (a, b) =>
        new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
    );
  } else {
    items.sort(
      (a, b) =>
        new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime(),
    );
  }

  return items;
});

// Selected image for modal
const selectedImage = ref<Job | null>(null);
const isPreviewOpen = ref(false);

function openPreview(image: Job) {
  selectedImage.value = image;
  isPreviewOpen.value = true;
}

function closePreview() {
  isPreviewOpen.value = false;
  selectedImage.value = null;
}

function formatDate(dateStr: string) {
  return new Date(dateStr).toLocaleDateString("es-ES", {
    day: "numeric",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
  });
}

function getStatusConfig(status: string) {
  switch (status) {
    case "completed":
      return {
        label: "Completado",
        classes: "text-green-700 bg-green-50 border-green-300",
        icon: "i-lucide-check-circle",
      };
    case "processing":
      return {
        label: "Procesando",
        classes: "text-amber-700 bg-amber-50 border-amber-300",
        icon: "i-lucide-loader-2",
      };
    case "failed":
      return {
        label: "Error",
        classes: "text-red-700 bg-red-50 border-red-300",
        icon: "i-lucide-x-circle",
      };
    default:
      return {
        label: "En cola",
        classes: "text-gray-700 bg-gray-50 border-gray-300",
        icon: "i-lucide-clock",
      };
  }
}

function downloadImage(job: Job) {
  if (job.resultUrl) {
    window.open(job.resultUrl, "_blank");
  }
}

async function deleteImage(job: Job) {
  if (confirm("¿Estás seguro de que deseas eliminar este trabajo?")) {
    await cancelJob(job.id);
    fetchJobs({ limit: 100 }); // Refresh list
    closePreview();
  }
}

async function retryImage(_job: Job) {
  // Retry logic not yet implemented in backend usually, requires creating new job
  const toast = useToast();
  toast.add({
    title: "Próximamente",
    description:
      "La función de reintento estará disponible en la próxima actualización.",
    icon: "i-lucide-wrench",
    color: "warning",
  });
}

// Helper to get a display name
function getJobName(job: Job) {
  // If we had input filename validation, we would use it. Falling back to ID or Mode.
  return job.prompt || `${job.mode || "Imagen"} - ${job.id.slice(0, 6)}`;
}
</script>

<template>
  <div>
    <!-- Header with filters -->
    <div
      class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8"
    >
      <div>
        <h2 class="text-2xl font-black uppercase tracking-tight text-black">
          Tus Imágenes
        </h2>
        <p class="text-sm text-gray-500 font-medium">
          {{ filteredImages.length }} imagen{{
            filteredImages.length !== 1 ? "es" : ""
          }}
        </p>
      </div>

      <div class="flex flex-col sm:flex-row flex-wrap items-center gap-3">
        <!-- Search Bar -->
        <div class="relative w-full sm:w-64">
          <input
            v-model="searchQuery"
            type="text"
            placeholder="Buscar..."
            class="w-full bg-white border-2 border-gray-300 rounded-lg px-4 py-2 pl-10 text-sm text-black placeholder-gray-400 focus:outline-none focus:border-black transition-colors font-medium"
            @input="handleSearch"
          />
          <UIcon
            name="i-lucide-search"
            class="absolute left-3 top-2.5 w-4 h-4 text-gray-400"
          />
          <button
            v-if="searchQuery"
            class="absolute right-3 top-2.5 text-gray-400 hover:text-black"
            @click="clearSearch"
          >
            <UIcon name="i-lucide-x" class="w-4 h-4" />
          </button>
        </div>

        <!-- Status filter -->
        <div class="relative">
          <select
            v-model="statusFilter"
            class="appearance-none bg-white border-2 border-gray-300 rounded-lg px-4 py-2 pr-8 text-sm text-black focus:outline-none focus:border-black cursor-pointer font-medium"
          >
            <option value="all">Todas</option>
            <option value="completed">Completadas</option>
            <option value="processing">Procesando</option>
            <option value="failed">Con Error</option>
          </select>
          <UIcon
            name="i-lucide-chevron-down"
            class="absolute right-3 top-2.5 w-4 h-4 text-gray-400 pointer-events-none"
          />
        </div>

        <!-- Sort -->
        <div class="relative">
          <select
            v-model="sortBy"
            class="appearance-none bg-white border-2 border-gray-300 rounded-lg px-4 py-2 pr-8 text-sm text-black focus:outline-none focus:border-black cursor-pointer font-medium"
          >
            <option value="newest">Más recientes</option>
            <option value="oldest">Más antiguas</option>
          </select>
          <UIcon
            name="i-lucide-chevron-down"
            class="absolute right-3 top-2.5 w-4 h-4 text-gray-400 pointer-events-none"
          />
        </div>

        <!-- New image button -->
        <NuxtLink :to="localePath('/app/studio')">
          <button
            class="flex items-center gap-2 px-4 py-2 rounded-lg bg-black text-white text-sm font-bold uppercase tracking-wide hover:bg-gray-800 transition-colors border-2 border-black shrink-0"
          >
            <UIcon name="i-lucide-plus" class="w-4 h-4" />
            Nueva
          </button>
        </NuxtLink>
      </div>
    </div>

    <!-- Loading State -->
    <div
      v-if="loading && jobs.length === 0"
      class="border-2 border-black rounded-xl p-16 text-center flex items-center justify-center"
    >
      <UIcon
        name="i-lucide-loader-2"
        class="w-10 h-10 text-black animate-spin"
      />
    </div>

    <!-- Empty state -->
    <div
      v-else-if="filteredImages.length === 0"
      class="border-2 border-black rounded-xl p-16 text-center"
    >
      <div
        class="w-20 h-20 mx-auto mb-6 bg-gray-100 rounded-full flex items-center justify-center border-2 border-black"
      >
        <UIcon name="i-lucide-images" class="w-10 h-10 text-black" />
      </div>
      <h3 class="text-lg font-bold text-black mb-2">No hay imágenes</h3>
      <p class="text-gray-500 mb-8 max-w-sm mx-auto font-medium">
        {{
          statusFilter === "all"
            ? "Aún no has procesado ninguna imagen. ¡Comienza ahora!"
            : "No hay imágenes con este estado."
        }}
      </p>
      <NuxtLink :to="localePath('/app/studio')">
        <button
          class="bg-black text-white font-bold text-sm uppercase px-6 py-3 rounded-lg hover:bg-gray-800 transition-colors inline-flex items-center gap-2 tracking-wide"
        >
          <UIcon name="i-lucide-sparkles" class="w-4 h-4" />
          Crear Primera Imagen
        </button>
      </NuxtLink>
    </div>

    <!-- Image grid -->
    <div v-else class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
      <div
        v-for="image in filteredImages"
        :key="image.id"
        class="group relative border-2 border-gray-200 rounded-xl overflow-hidden hover:border-black hover:shadow-lg transition-all cursor-pointer bg-white"
        @click="openPreview(image)"
      >
        <!-- Thumbnail -->
        <div
          class="aspect-square bg-gray-50 flex items-center justify-center relative overflow-hidden"
        >
          <!-- Show result url if available, else placeholder icon -->
          <img
            v-if="image.resultUrl"
            :src="image.resultUrl"
            class="w-full h-full object-cover transition-transform group-hover:scale-105"
            loading="lazy"
          />
          <UIcon v-else name="i-lucide-image" class="w-12 h-12 text-gray-300" />

          <!-- Status overlay -->
          <div
            v-if="image.status === 'processing' || image.status === 'queued'"
            class="absolute inset-0 bg-black/60 flex items-center justify-center backdrop-blur-sm"
          >
            <div class="text-center text-white">
              <UIcon
                name="i-lucide-loader-2"
                class="w-8 h-8 animate-spin mx-auto mb-2"
              />
              <span class="text-sm font-bold">{{
                image.status === "queued" ? "En Cola" : "Procesando..."
              }}</span>
            </div>
          </div>

          <!-- Hover overlay -->
          <div
            class="absolute inset-0 bg-black/50 transition-all opacity-0 group-hover:opacity-100 flex items-center justify-center gap-2"
          >
            <button
              title="Ver"
              class="p-2.5 rounded-full bg-white text-black hover:bg-gray-100 transition-colors"
            >
              <UIcon name="i-lucide-eye" class="w-5 h-5" />
            </button>
            <button
              v-if="image.resultUrl"
              title="Descargar"
              class="p-2.5 rounded-full bg-white text-black hover:bg-gray-100 transition-colors"
              @click.stop="downloadImage(image)"
            >
              <UIcon name="i-lucide-download" class="w-5 h-5" />
            </button>
          </div>
        </div>

        <!-- Info -->
        <div class="p-4 border-t-2 border-gray-200">
          <p class="text-sm font-bold text-black truncate mb-2">
            {{ getJobName(image) }}
          </p>
          <div class="flex items-center justify-between">
            <span class="text-xs text-gray-500 font-medium">{{
              formatDate(image.createdAt)
            }}</span>
            <span
              class="px-2 py-0.5 rounded text-[10px] font-black uppercase border"
              :class="getStatusConfig(image.status).classes"
            >
              {{ getStatusConfig(image.status).label }}
            </span>
          </div>
        </div>
      </div>
    </div>

    <!-- Preview Modal -->
    <UModal v-model:open="isPreviewOpen" fullscreen>
      <template #content>
        <div
          v-if="selectedImage"
          class="h-full flex flex-col bg-white text-black"
        >
          <!-- Header -->
          <div
            class="flex items-center justify-between p-6 border-b-2 border-black"
          >
            <div>
              <h3 class="text-lg font-bold text-black">
                {{ getJobName(selectedImage) }}
              </h3>
              <p class="text-sm text-gray-500 font-medium">
                {{ selectedImage.mode }} •
                {{ formatDate(selectedImage.createdAt) }}
              </p>
            </div>
            <div class="flex items-center gap-4">
              <span
                class="px-3 py-1 rounded text-xs font-black uppercase flex items-center gap-1.5 border"
                :class="getStatusConfig(selectedImage.status).classes"
              >
                <UIcon
                  :name="getStatusConfig(selectedImage.status).icon"
                  class="w-3.5 h-3.5"
                  :class="
                    selectedImage.status === 'processing' && 'animate-spin'
                  "
                />
                {{ getStatusConfig(selectedImage.status).label }}
              </span>

              <button
                class="p-2 rounded-lg hover:bg-gray-100 text-black transition-colors border-2 border-transparent hover:border-black"
                @click="closePreview"
              >
                <UIcon name="i-lucide-x" class="w-6 h-6" />
              </button>
            </div>
          </div>

          <!-- Image preview -->
          <div
            class="flex-1 bg-gray-50 flex items-center justify-center p-8 relative overflow-hidden"
          >
            <!-- Background pattern (checkerboard for transparency) -->
            <div
              class="absolute inset-0 opacity-5"
              style="
                background-image:
                  linear-gradient(45deg, #000 25%, transparent 25%),
                  linear-gradient(-45deg, #000 25%, transparent 25%),
                  linear-gradient(45deg, transparent 75%, #000 75%),
                  linear-gradient(-45deg, transparent 75%, #000 75%);
                background-size: 20px 20px;
                background-position:
                  0 0,
                  0 10px,
                  10px -10px,
                  -10px 0px;
              "
            />

            <img
              v-if="selectedImage.resultUrl"
              :src="selectedImage.resultUrl"
              class="max-w-full max-h-full object-contain relative z-10 shadow-2xl rounded-lg border-2 border-black"
            />
            <UIcon
              v-else
              name="i-lucide-image"
              class="w-32 h-32 text-gray-300 relative z-10"
            />
          </div>

          <!-- Footer/Actions -->
          <div
            class="p-6 border-t-2 border-black bg-white flex justify-between items-center"
          >
            <button
              class="text-red-600 hover:text-red-700 hover:bg-red-50 px-4 py-2 rounded-lg transition-colors text-sm font-bold flex items-center gap-2 border-2 border-transparent hover:border-red-300"
              @click="deleteImage(selectedImage)"
            >
              <UIcon name="i-lucide-trash-2" class="w-4 h-4" />
              Eliminar
            </button>
            <div class="flex gap-3">
              <button
                v-if="selectedImage.status === 'failed'"
                class="px-4 py-2 rounded-lg border-2 border-black text-black hover:bg-gray-50 transition-colors text-sm font-bold flex items-center gap-2 uppercase"
                @click="retryImage(selectedImage)"
              >
                <UIcon name="i-lucide-refresh-cw" class="w-4 h-4" />
                Reintentar
              </button>
              <button
                v-if="
                  selectedImage.status === 'completed' &&
                  selectedImage.resultUrl
                "
                class="px-6 py-2 rounded-lg bg-black text-white hover:bg-gray-800 transition-colors text-sm font-bold flex items-center gap-2 uppercase tracking-wide border-2 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:shadow-none hover:translate-x-[2px] hover:translate-y-[2px]"
                @click="downloadImage(selectedImage)"
              >
                <UIcon name="i-lucide-download" class="w-4 h-4" />
                Descargar
              </button>
            </div>
          </div>
        </div>
      </template>
    </UModal>
  </div>
</template>
