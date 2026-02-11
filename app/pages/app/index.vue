<script setup lang="ts">
import { useTimeAgo } from "@vueuse/core";
import {
  getJobStatusClasses as getStatusColor,
  getJobStatusLabel as getStatusLabel,
  getJobStatusIcon as getStatusIcon,
} from "~/constants/jobStatus";

definePageMeta({
  layout: "dashboard",
  middleware: "auth",
});

useSeoMeta({
  title: "Dashboard — AuraPic",
  robots: "noindex",
});

const localePath = useLocalePath();
const { user } = useAuth();
const { stats, recentActivity, fetchDashboardData, loading } = useDashboard();

// User credits (fallback to 0 if not loaded yet)
const credits = computed(
  () => stats.value?.credits ?? user.value?.credits ?? 0,
);
const userName = computed(() => user.value?.fullName ?? "Usuario");

onMounted(() => {
  fetchDashboardData();
});
</script>

<template>
  <div class="space-y-8">
    <!-- Welcome Section -->
    <section
      class="flex flex-col md:flex-row md:items-center justify-between gap-4"
    >
      <div>
        <h2
          class="text-3xl font-black uppercase tracking-tight mb-1 text-black"
        >
          Hola, {{ userName }}
        </h2>
        <p class="text-gray-900 font-medium">
          Gestiona tus activos visuales industriales de alta gama.
        </p>
      </div>
      <div>
        <NuxtLink :to="localePath('/app/studio')">
          <button
            class="bg-black text-white px-6 py-3 text-sm font-bold uppercase tracking-wide rounded-lg hover:bg-gray-800 ring-2 ring-black hover:ring-offset-2 transition-all flex items-center gap-2"
          >
            <UIcon name="i-lucide-plus" class="text-white w-4 h-4" />
            Crear Nueva Imagen
          </button>
        </NuxtLink>
      </div>
    </section>

    <!-- Stats Grid -->
    <section class="space-y-6">
      <!-- Top Row (Big Cards) -->
      <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
        <!-- Card 1: Credits -->
        <div
          class="border-2 border-black rounded-xl p-6 flex flex-col justify-between h-48 relative group hover:bg-gray-50 transition-colors"
        >
          <div
            class="absolute top-6 right-6 w-10 h-10 rounded-lg bg-black text-white flex items-center justify-center group-hover:scale-110 transition-transform"
          >
            <UIcon name="i-lucide-zap" class="w-5 h-5" />
          </div>
          <p class="text-xs font-bold uppercase tracking-widest text-black">
            Créditos Disponibles
          </p>
          <div>
            <p class="text-7xl font-black tracking-tighter text-black">
              {{ credits }}
            </p>
            <p class="text-sm font-bold text-gray-900 mt-1 uppercase">
              Créditos Restantes
            </p>
          </div>
        </div>

        <!-- Card 2: Success Rate -->
        <div
          class="border-2 border-black rounded-xl p-6 flex flex-col justify-between h-48 relative group hover:bg-gray-50 transition-colors"
        >
          <div
            class="absolute top-6 right-6 w-10 h-10 rounded-lg bg-black text-white flex items-center justify-center group-hover:scale-110 transition-transform"
          >
            <UIcon name="i-lucide-check-circle" class="w-5 h-5" />
          </div>
          <p class="text-xs font-bold uppercase tracking-widest text-black">
            Tasa de Éxito
          </p>
          <div>
            <p class="text-7xl font-black tracking-tighter text-black">
              {{ stats?.successRate ?? "-" }}<span class="text-4xl">%</span>
            </p>
            <p class="text-sm font-bold text-gray-900 mt-1 uppercase">
              Ratio de Completados
            </p>
          </div>
        </div>
      </div>

      <!-- Bottom Row (Small Cards) -->
      <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
        <!-- Processed -->
        <div
          class="border-2 border-black rounded-xl p-5 h-36 flex flex-col justify-between hover:bg-gray-50 transition-colors group"
        >
          <div
            class="text-black group-hover:scale-110 transition-transform origin-left"
          >
            <UIcon name="i-lucide-camera" class="w-8 h-8" />
          </div>
          <div>
            <p class="text-4xl font-black leading-none text-black">
              {{ stats?.processedToday ?? 0 }}
            </p>
            <p
              class="text-xs font-bold uppercase mt-2 text-black tracking-wide"
            >
              Procesadas Total
            </p>
          </div>
        </div>

        <!-- In Queue -->
        <div
          class="border-2 border-black rounded-xl p-5 h-36 flex flex-col justify-between hover:bg-gray-50 transition-colors group"
        >
          <div
            class="text-black group-hover:scale-110 transition-transform origin-left"
          >
            <UIcon name="i-lucide-clock" class="w-8 h-8" />
          </div>
          <div>
            <p class="text-4xl font-black leading-none text-black">
              {{ stats?.inQueue ?? 0 }}
            </p>
            <p
              class="text-xs font-bold uppercase mt-2 text-black tracking-wide"
            >
              En Cola
            </p>
          </div>
        </div>

        <!-- Average Time -->
        <div
          class="border-2 border-black rounded-xl p-5 h-36 flex flex-col justify-between hover:bg-gray-50 transition-colors group"
        >
          <div
            class="text-black group-hover:scale-110 transition-transform origin-left"
          >
            <UIcon name="i-lucide-gauge" class="w-8 h-8" />
          </div>
          <div>
            <p class="text-4xl font-black leading-none text-black">
              {{ stats?.avgProcessingTime ?? "-" }}
            </p>
            <p
              class="text-xs font-bold uppercase mt-2 text-black tracking-wide"
            >
              Tiempo Promedio
            </p>
          </div>
        </div>
      </div>
    </section>

    <!-- Bottom Section (Actions & Activity) -->
    <section class="grid grid-cols-1 lg:grid-cols-12 gap-6">
      <!-- Left Column: Quick Actions (Span 4) -->
      <div
        class="lg:col-span-4 border-2 border-black rounded-xl p-6 flex flex-col h-full bg-white"
      >
        <h3
          class="text-sm font-black uppercase flex items-center gap-3 mb-6 text-black tracking-wide border-b-2 border-black pb-4"
        >
          <UIcon name="i-lucide-zap" class="text-black w-5 h-5 fill-black" />
          Acciones Rápidas
        </h3>

        <div class="space-y-4 flex-1">
          <NuxtLink :to="localePath('/app/gallery')">
            <button
              class="w-full border-2 border-black rounded-lg py-4 px-5 flex items-center gap-4 hover:bg-black hover:text-white transition-all text-left group shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:shadow-none hover:translate-x-[2px] hover:translate-y-[2px]"
            >
              <UIcon
                name="i-lucide-images"
                class="w-5 h-5 text-black group-hover:text-white transition-colors"
              />
              <span class="font-bold text-sm uppercase">Galería</span>
            </button>
          </NuxtLink>
        </div>

        <NuxtLink :to="localePath('/pricing')">
          <button
            class="w-full bg-[#1e1e90] text-white font-black text-sm uppercase py-4 mt-6 rounded-lg hover:bg-blue-900 hover:shadow-lg transition-all tracking-wide border-2 border-transparent"
          >
            Obtener Más Créditos
          </button>
        </NuxtLink>
      </div>

      <!-- Right Column: Recent Activity (Span 8) -->
      <div
        class="lg:col-span-8 border-2 border-black rounded-xl p-6 h-full flex flex-col"
      >
        <div
          class="flex items-center justify-between mb-6 pb-4 border-b-2 border-black"
        >
          <h3
            class="text-sm font-black uppercase flex items-center gap-3 text-black tracking-wide"
          >
            <UIcon name="i-lucide-history" class="text-black w-5 h-5" />
            Actividad Reciente
          </h3>
          <NuxtLink
            :to="localePath('/app/gallery')"
            class="text-xs font-bold uppercase flex items-center gap-1 text-black hover:underline decoration-2"
          >
            Ver Todo
            <UIcon name="i-lucide-arrow-right" class="w-4 h-4" />
          </NuxtLink>
        </div>

        <div
          v-if="loading && recentActivity.length === 0"
          class="flex-1 flex items-center justify-center py-12"
        >
          <UIcon
            name="i-lucide-loader-2"
            class="w-8 h-8 text-black animate-spin"
          />
        </div>

        <div v-else-if="recentActivity.length > 0" class="space-y-2">
          <!-- Item Iterator -->
          <div
            v-for="job in recentActivity"
            :key="job.id"
            class="flex items-center justify-between py-3 px-4 rounded-lg border-2 border-transparent hover:border-black hover:bg-gray-50 transition-all"
          >
            <div class="flex items-center gap-4">
              <div
                class="w-10 h-10 rounded-full border-2 border-black flex items-center justify-center text-black bg-white"
                :class="
                  job.status === 'failed'
                    ? 'text-red-600 border-red-600 bg-red-50'
                    : ''
                "
              >
                <UIcon :name="getStatusIcon(job.status)" class="w-5 h-5" />
              </div>
              <div class="min-w-0">
                <p
                  class="font-bold text-sm truncate max-w-[150px] md:max-w-xs text-black"
                >
                  {{ job.filename }}
                </p>
                <p
                  class="text-xs font-bold text-gray-500 mt-0.5 flex flex-wrap gap-1 uppercase"
                >
                  <span class="text-black">{{ job.mode }}</span>
                  <span>•</span>
                  <span>{{ useTimeAgo(job.createdAt).value }}</span>
                </p>
              </div>
            </div>
            <span
              class="text-[10px] font-black px-3 py-1.5 rounded border-2 uppercase shrink-0"
              :class="getStatusColor(job.status)"
            >
              {{ getStatusLabel(job.status) }}
            </span>
          </div>
        </div>

        <div
          v-else
          class="flex-1 flex flex-col items-center justify-center py-12 text-black text-center"
        >
          <div
            class="w-16 h-16 rounded-full border-2 border-black flex items-center justify-center mb-4 bg-gray-50"
          >
            <UIcon name="i-lucide-inbox" class="w-8 h-8 text-black" />
          </div>
          <p class="text-base font-bold text-black">
            No hay actividad reciente
          </p>
          <NuxtLink
            :to="localePath('/app/studio')"
            class="mt-4 px-6 py-2 bg-black text-white text-xs font-bold uppercase rounded hover:bg-gray-800 transition-colors"
          >
            Crear primera imagen
          </NuxtLink>
        </div>
      </div>
    </section>
  </div>
</template>
