<script setup lang="ts">
import { useTimeAgo } from "@vueuse/core";

definePageMeta({
  layout: "dashboard",
  middleware: "auth", // TODO: Create auth middleware
});

useSeoMeta({
  title: "Dashboard — AuraPic",
  robots: "noindex",
});

const localePath = useLocalePath();
const { user, isAuthenticated } = useAuth();
const { stats, recentActivity, fetchDashboardData, loading } = useDashboard();

// Redirect if not authenticated (temporary until middleware is created)
if (!isAuthenticated.value) {
  navigateTo(localePath("/auth/login"));
}

// User credits (fallback to 0 if not loaded yet)
const credits = computed(
  () => stats.value?.credits ?? user.value?.credits ?? 0,
);
const userName = computed(() => user.value?.fullName ?? "Usuario");

onMounted(() => {
  fetchDashboardData();
});

// Helper for status styles
function getStatusColor(status: string) {
  switch (status) {
    case "completed":
      return "bg-green-100 text-green-800 border-green-200";
    case "processing":
      return "bg-blue-100 text-blue-800 border-blue-200";
    case "queued":
      return "bg-yellow-100 text-yellow-800 border-yellow-200";
    case "failed":
      return "bg-red-100 text-red-800 border-red-200";
    default:
      return "bg-gray-100 text-gray-800 border-gray-200";
  }
}

function getStatusLabel(status: string) {
  switch (status) {
    case "completed":
      return "Completado";
    case "processing":
      return "Procesando";
    case "queued":
      return "En Cola";
    case "failed":
      return "Fallido";
    default:
      return status;
  }
}

function getStatusIcon(status: string) {
  switch (status) {
    case "completed":
      return "check_circle";
    case "processing":
      return "settings_motion_mode";
    case "queued":
      return "hourglass_top";
    case "failed":
      return "error";
    default:
      return "help";
  }
}
</script>

<template>
  <div>
    <!-- Welcome Section -->
    <section
      class="flex flex-col md:flex-row md:items-center justify-between gap-4"
    >
      <div>
        <h2 class="text-4xl font-black uppercase tracking-tight mb-1">
          Hola, {{ userName }}
        </h2>
        <p class="text-gray-600 font-medium">
          Gestiona tus activos visuales industriales de alta gama.
        </p>
      </div>
      <div>
        <NuxtLink :to="localePath('/app/studio')">
          <button
            class="bg-black text-white px-6 py-3 text-sm font-bold uppercase tracking-wide hover:bg-gray-800 transition-colors flex items-center gap-2"
          >
            <span
              class="material-symbols-outlined text-xs"
              style="font-variation-settings: &quot;FILL&quot; 1"
              >add</span
            >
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
          class="border border-black p-6 flex flex-col justify-between h-48 relative group hover:bg-gray-50 transition-colors"
        >
          <div
            class="absolute top-6 right-6 group-hover:scale-110 transition-transform"
          >
            <span
              class="material-symbols-outlined text-2xl text-black"
              style="font-variation-settings: &quot;FILL&quot; 1"
              >bolt</span
            >
          </div>
          <p class="text-xs font-bold uppercase tracking-wider text-gray-800">
            Available Credits
          </p>
          <div>
            <p class="text-7xl font-black tracking-tighter">
              {{ credits }}
            </p>
            <p class="text-sm font-bold text-gray-800 mt-1 uppercase">
              Créditos Restantes
            </p>
          </div>
        </div>

        <!-- Card 2: Success Rate -->
        <div
          class="border border-black p-6 flex flex-col justify-between h-48 relative group hover:bg-gray-50 transition-colors"
        >
          <div
            class="absolute top-6 right-6 group-hover:scale-110 transition-transform"
          >
            <span
              class="material-symbols-outlined text-2xl text-black"
              style="font-variation-settings: &quot;FILL&quot; 1"
              >check_circle</span
            >
          </div>
          <p class="text-xs font-bold uppercase tracking-wider text-gray-800">
            Success Rate
          </p>
          <div>
            <p class="text-7xl font-black tracking-tighter">
              {{ stats?.successRate ?? "-" }}<span class="text-4xl">%</span>
            </p>
            <p class="text-sm font-bold text-gray-800 mt-1 uppercase">
              Tasa de Éxito
            </p>
          </div>
        </div>
      </div>

      <!-- Bottom Row (Small Cards) -->
      <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
        <!-- Processed -->
        <div
          class="border border-black p-5 h-32 flex flex-col justify-between hover:bg-gray-50 transition-colors"
        >
          <div class="text-xl">
            <span class="material-symbols-outlined">photo_camera</span>
          </div>
          <div>
            <p class="text-3xl font-black leading-none">
              {{ stats?.processedToday ?? 0 }}
            </p>
            <p class="text-[11px] font-bold uppercase mt-1">Procesadas Total</p>
          </div>
        </div>

        <!-- In Queue -->
        <div
          class="border border-black p-5 h-32 flex flex-col justify-between hover:bg-gray-50 transition-colors"
        >
          <div class="text-xl">
            <span class="material-symbols-outlined">schedule</span>
          </div>
          <div>
            <p class="text-3xl font-black leading-none">
              {{ stats?.inQueue ?? 0 }}
            </p>
            <p class="text-[11px] font-bold uppercase mt-1">En Cola</p>
          </div>
        </div>

        <!-- Average Time -->
        <div
          class="border border-black p-5 h-32 flex flex-col justify-between hover:bg-gray-50 transition-colors"
        >
          <div class="text-xl">
            <span class="material-symbols-outlined">speed</span>
          </div>
          <div>
            <p class="text-3xl font-black leading-none">
              {{ stats?.avgProcessingTime ?? "-" }}
            </p>
            <p class="text-[11px] font-bold uppercase mt-1">Tiempo Promedio</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Bottom Section (Actions & Activity) -->
    <section class="grid grid-cols-1 lg:grid-cols-12 gap-6">
      <!-- Left Column: Quick Actions (Span 4) -->
      <div class="lg:col-span-4 border border-black p-6 flex flex-col h-full">
        <h3 class="text-sm font-bold uppercase flex items-center gap-2 mb-6">
          <span
            class="bg-black text-white w-6 h-6 flex items-center justify-center text-xs"
          >
            <span
              class="material-symbols-outlined text-xs"
              style="font-variation-settings: &quot;FILL&quot; 1"
              >bolt</span
            >
          </span>
          Quick Actions
        </h3>

        <div class="space-y-4 flex-1">
          <NuxtLink :to="localePath('/app/gallery')">
            <button
              class="w-full border border-black py-3 px-4 flex items-center gap-3 hover:bg-gray-50 transition-colors text-left group"
            >
              <span
                class="material-symbols-outlined text-lg group-hover:scale-110 transition-transform"
                >collections</span
              >
              <span class="font-bold text-sm uppercase">Gallery</span>
            </button>
          </NuxtLink>

          <!-- Temporarily hidden settings -->
          <!--
          <NuxtLink :to="localePath('/app/settings')">
            <button class="w-full border border-black py-3 px-4 flex items-center gap-3 hover:bg-gray-50 transition-colors text-left group">
              <span class="material-symbols-outlined text-lg group-hover:scale-110 transition-transform">settings</span>
              <span class="font-bold text-sm uppercase">Settings</span>
            </button>
          </NuxtLink>
           -->
        </div>

        <NuxtLink :to="localePath('/pricing')">
          <button
            class="w-full bg-[#1e1e90] text-white font-bold text-sm uppercase py-4 mt-6 hover:bg-blue-900 transition-colors"
          >
            Get More Credits
          </button>
        </NuxtLink>
      </div>

      <!-- Right Column: Recent Activity (Span 8) -->
      <div class="lg:col-span-8 border border-black p-6 h-full flex flex-col">
        <div class="flex items-center justify-between mb-6">
          <h3 class="text-sm font-bold uppercase flex items-center gap-2">
            <span
              class="bg-black text-white w-6 h-6 flex items-center justify-center text-xs"
            >
              <span
                class="material-symbols-outlined text-xs"
                style="font-variation-settings: &quot;FILL&quot; 1"
                >history</span
              >
            </span>
            Recent Activity
          </h3>
          <NuxtLink
            :to="localePath('/app/gallery')"
            class="text-xs font-bold uppercase flex items-center gap-1 hover:underline"
          >
            View All
            <span class="material-symbols-outlined text-sm">arrow_forward</span>
          </NuxtLink>
        </div>

        <div
          v-if="loading && recentActivity.length === 0"
          class="flex-1 flex items-center justify-center py-12"
        >
          <span
            class="material-symbols-outlined animate-spin text-3xl text-gray-400"
            >progress_activity</span
          >
        </div>

        <div v-else-if="recentActivity.length > 0" class="space-y-4">
          <!-- Item Iterator -->
          <div
            v-for="job in recentActivity"
            :key="job.id"
            class="flex items-center justify-between py-2 border-b border-gray-100 last:border-0"
          >
            <div class="flex items-center gap-4">
              <div
                class="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center text-gray-600 border border-gray-200"
                :class="
                  job.status === 'failed'
                    ? 'text-red-600 bg-red-50 border-red-100'
                    : ''
                "
              >
                <span class="material-symbols-outlined">{{
                  getStatusIcon(job.status)
                }}</span>
              </div>
              <div class="min-w-0">
                <p class="font-bold text-sm truncate max-w-[150px] md:max-w-xs">
                  {{ job.filename }}
                </p>
                <p class="text-xs text-gray-500 mt-0.5 flex flex-wrap gap-1">
                  <span>{{ job.mode }}</span>
                  <span>•</span>
                  <span>{{ useTimeAgo(job.createdAt).value }}</span>
                </p>
              </div>
            </div>
            <span
              class="text-[10px] font-bold px-2 py-1 rounded border uppercase shrink-0"
              :class="getStatusColor(job.status)"
            >
              {{ getStatusLabel(job.status) }}
            </span>
          </div>
        </div>

        <div
          v-else
          class="flex-1 flex flex-col items-center justify-center py-12 text-gray-400 text-center"
        >
          <span class="material-symbols-outlined text-4xl mb-2">inbox</span>
          <p class="text-sm font-medium">No hay actividad reciente</p>
          <NuxtLink
            :to="localePath('/app/studio')"
            class="mt-4 text-xs font-bold text-black border-b border-black"
          >
            Crear primera imagen
          </NuxtLink>
        </div>
      </div>
    </section>
  </div>
</template>
