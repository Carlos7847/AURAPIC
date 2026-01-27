<script setup lang="ts">
import { formatDistanceToNow } from "date-fns";
import { es } from "date-fns/locale";
import type { JobStatus, Job } from "~/composables/useJobs";

definePageMeta({
  layout: "dashboard",
});

// Composables
const { jobs, jobsTotal, loading, fetchJobs, searchJobs, cancelJob } =
  useJobs();
const toast = useToast();

// State
const searchQuery = ref("");
const selectedStatus = ref<string>("all");
const page = ref(1);
const pageCount = ref(10);
const refreshing = ref(false);

// Columns for UTable
const columns = [
  { key: "id", label: "ID" },
  { key: "mode", label: "Tipo" },
  { key: "status", label: "Estado" },
  { key: "createdAt", label: "Creado" },
  { key: "actions", label: "Acciones" },
];

// Status options for tabs
const statusOptions = [
  { label: "Todos", value: "all" },
  { label: "Procesando", value: "processing" },
  { label: "Completados", value: "completed" },
  { label: "Fallidos", value: "failed" },
];

const localJobs = ref<Job[]>([]);

// Methods
const loadJobs = async () => {
  refreshing.value = true;
  try {
    const status =
      selectedStatus.value === "all"
        ? undefined
        : (selectedStatus.value as JobStatus);
    await fetchJobs({
      status,
      limit: pageCount.value,
      offset: (page.value - 1) * pageCount.value,
    });
  } catch {
    toast.add({
      title: "Error",
      description: "No se pudieron cargar los trabajos",
      color: "error",
    });
  } finally {
    refreshing.value = false;
  }
};

const executeSearch = async () => {
  if (!searchQuery.value) {
    loadJobs(); // standard fetch
    return;
  }

  try {
    const results = await searchJobs({ q: searchQuery.value });
    localJobs.value = results;
  } catch {
    toast.add({ title: "Error en búsqueda", color: "error" });
  }
};

// handleSearch removed as it was unused and just wrapped executeSearch

const handleCancel = async (id: string) => {
  try {
    await cancelJob(id);
    toast.add({
      title: "Trabajo cancelado",
      color: "success",
    });
    loadJobs(); // Refresh list
  } catch {
    toast.add({
      title: "Error al cancelar",
      description: "No se pudo cancelar el trabajo",
      color: "error",
    });
  }
};

// Utils
const formatDate = (dateStr: string) => {
  return formatDistanceToNow(new Date(dateStr), {
    addSuffix: true,
    locale: es,
  });
};

const getStatusColor = (status: string) => {
  const map: Record<string, string> = {
    queued: "neutral",
    processing: "primary",
    completed: "success",
    failed: "error",
    cancelled: "warning",
  };
  return map[status] || "neutral";
};

const getStatusLabel = (status: string) => {
  const map: Record<string, string> = {
    queued: "En cola",
    processing: "Procesando",
    completed: "Completado",
    failed: "Fallido",
    cancelled: "Cancelado",
  };
  return map[status] || status;
};

// Lifecycle
onMounted(() => {
  loadJobs();

  // Auto-refresh active jobs
  const interval = setInterval(() => {
    // If we are viewing "processing" or "all", refresh silently
    if (
      ["all", "processing"].includes(selectedStatus.value) &&
      !searchQuery.value
    ) {
      const status =
        selectedStatus.value === "all"
          ? undefined
          : (selectedStatus.value as JobStatus);
      fetchJobs({
        status,
        limit: pageCount.value,
        offset: (page.value - 1) * pageCount.value,
      });
    }
  }, 5000);

  onUnmounted(() => clearInterval(interval));
});

// Watchers
watch(jobs, (newJobs) => {
  if (!searchQuery.value) {
    // Ensure newJobs is treated as array
    localJobs.value = [...(newJobs || [])];
  }
});

watch(selectedStatus, () => {
  page.value = 1;
  searchQuery.value = "";
  loadJobs();
});

watch(page, () => {
  loadJobs();
});

const getJob = (row: unknown): Job => {
  return row as Job;
};
</script>

<template>
  <div class="max-w-7xl mx-auto space-y-6">
    <!-- Header -->
    <div
      class="flex flex-col sm:flex-row sm:items-center justify-between gap-4"
    >
      <div>
        <h1 class="text-2xl font-bold text-gray-900">Historial de Trabajos</h1>
        <p class="text-gray-500">
          Administra tus procesos de generación de imágenes
        </p>
      </div>
      <div class="flex items-center gap-2">
        <UButton
          icon="i-heroicons-arrow-path"
          variant="ghost"
          color="neutral"
          :loading="refreshing"
          @click="loadJobs"
        >
          Actualizar
        </UButton>
      </div>
    </div>

    <!-- Filters & Search -->
    <div
      class="flex flex-col sm:flex-row items-center justify-between gap-4 bg-white p-4 rounded-xl border border-gray-200 shadow-sm"
    >
      <!-- Tabs -->
      <div class="flex p-1 bg-gray-100 rounded-lg">
        <button
          v-for="option in statusOptions"
          :key="option.value"
          class="px-4 py-1.5 text-sm font-medium rounded-md transition-all"
          :class="
            selectedStatus === option.value
              ? 'bg-white text-black shadow-sm'
              : 'text-gray-500 hover:text-gray-700'
          "
          @click="selectedStatus = option.value"
        >
          {{ option.label }}
        </button>
      </div>

      <!-- Search -->
      <div class="w-full sm:w-64">
        <UInput
          v-model="searchQuery"
          icon="i-heroicons-magnifying-glass"
          placeholder="Buscar ..."
          :ui="{ trailing: 'pointer-events-auto' }"
          @keyup.enter="executeSearch"
        >
          <template #trailing>
            <UButton
              v-show="searchQuery !== ''"
              color="neutral"
              variant="link"
              icon="i-heroicons-x-mark"
              :padded="false"
              @click="
                searchQuery = '';
                loadJobs();
              "
            />
          </template>
        </UInput>
      </div>
    </div>

    <!-- Table -->
    <UCard>
      <UTable
        :rows="localJobs"
        :columns="columns as any"
        :loading="loading"
        class="w-full"
      >
        <template #id-data="{ row }">
          <span class="font-mono text-xs text-gray-500"
            >#{{ getJob(row).id.substring(0, 8) }}...</span
          >
        </template>

        <!-- Mode Column -->
        <template #mode-data="{ row }">
          <div class="flex items-center gap-2">
            <UIcon name="i-heroicons-sparkles" class="text-purple-500" />
            <span class="capitalize">{{ getJob(row).mode || "Standard" }}</span>
          </div>
        </template>

        <!-- Status Column -->
        <template #status-data="{ row }">
          <UBadge
            :color="getStatusColor(getJob(row).status) as any"
            variant="subtle"
            size="sm"
          >
            {{ getStatusLabel(getJob(row).status) }}
          </UBadge>
        </template>

        <!-- Created At Column -->
        <template #createdAt-data="{ row }">
          <span class="text-sm text-gray-600">
            {{ formatDate(getJob(row).createdAt) }}
          </span>
        </template>

        <!-- Actions Column -->
        <template #actions-data="{ row }">
          <div class="flex items-center gap-2">
            <!-- Cancel Action -->
            <UTooltip
              v-if="['queued', 'processing'].includes(getJob(row).status)"
              text="Cancelar"
            >
              <UButton
                icon="i-heroicons-stop"
                color="error"
                variant="ghost"
                size="xs"
                @click="handleCancel(getJob(row).id)"
              />
            </UTooltip>

            <!-- View Action (if completed) -->
            <UTooltip
              v-if="getJob(row).status === 'completed'"
              text="Ver Resultado"
            >
              <UButton
                icon="i-heroicons-eye"
                color="neutral"
                variant="ghost"
                size="xs"
                :to="`/app/gallery?highlight=${getJob(row).id}`"
              />
              <!-- Note: We can implement highlighting in gallery later, or just link to gallery -->
            </UTooltip>
          </div>
        </template>

        <!-- Empty State -->
        <template #empty-state>
          <div
            class="flex flex-col items-center justify-center py-12 text-center text-gray-400"
          >
            <UIcon name="i-heroicons-inbox" class="w-12 h-12 mb-2" />
            <p>No se encontraron trabajos</p>
          </div>
        </template>
      </UTable>

      <!-- Pagination -->
      <div
        v-if="jobsTotal > 0"
        class="flex justify-center border-t border-gray-200 py-3"
      >
        <UPagination
          v-model="page"
          :page-count="pageCount"
          :total="jobsTotal"
        />
      </div>
    </UCard>
  </div>
</template>
