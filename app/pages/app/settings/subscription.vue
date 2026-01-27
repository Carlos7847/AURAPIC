<script setup lang="ts">
import { PLAN_LIMITS } from "~/constants";

definePageMeta({
  layout: "dashboard",
});

useSeoMeta({
  title: "Suscripción",
  robots: "noindex",
});

const { user } = useAuth();
// Connect to jobs history
const { jobs, fetchJobs } = useJobs();

// Real data from Auth State
const subscription = computed(() => ({
  plan: user.value?.role === "ADMIN" ? "ADMIN" : "FREE",
  creditsRemaining: user.value?.credits || 0,
  creditsTotal: PLAN_LIMITS.FREE.CREDITS,
  currentPeriodEnd: new Date(
    new Date().getFullYear(),
    new Date().getMonth() + 1,
    0,
  ), // End of current month
}));

// Fetch real history on mount
onMounted(() => {
  fetchJobs({ limit: 5 });
});

// Map jobs to history format
const usageHistory = computed(() => {
  return jobs.value.map((job) => ({
    date: new Date(job.createdAt),
    credits: 1, // Assume 1 credit per job for now
    description: `${job.mode || "Procesamiento"} - ${job.resultUrl ? "Completado" : "Procesando"}`,
  }));
});

const creditsPercentage = computed(() => {
  return (
    (subscription.value.creditsRemaining / subscription.value.creditsTotal) *
    100
  );
});

function formatDate(date: Date) {
  return date.toLocaleDateString("es-ES", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

function formatDateTime(date: Date) {
  return date.toLocaleDateString("es-ES", {
    day: "numeric",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
  });
}
</script>

<template>
  <div>
    <div class="max-w-3xl">
      <h1 class="text-2xl font-bold text-white mb-8">
        Estado de la Suscripción
      </h1>

      <!-- Current Plan -->
      <div class="glass-panel p-6 mb-6">
        <div class="flex items-start justify-between mb-6">
          <div>
            <div class="flex items-center gap-3 mb-2">
              <h2 class="text-xl font-semibold text-white">
                Plan
                {{
                  subscription.plan === "FREE" ? "Gratuito" : subscription.plan
                }}
              </h2>
              <span
                class="px-2 py-0.5 rounded text-xs font-semibold bg-green-500/10 text-green-500 border border-green-500/20"
              >
                Activo
              </span>
            </div>
            <p class="text-sm text-zinc-400">
              Se renueva el {{ formatDate(subscription.currentPeriodEnd) }}
            </p>
          </div>
          <NuxtLink to="/pricing">
            <button
              class="flex items-center gap-2 px-4 py-2 rounded-lg bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 hover:bg-indigo-500/30 transition-colors text-sm font-medium"
            >
              <UIcon name="i-lucide-crown" class="w-4 h-4" />
              Actualizar Plan
            </button>
          </NuxtLink>
        </div>

        <!-- Credits usage -->
        <div class="bg-black/20 rounded-xl p-5 border border-white/5">
          <div class="flex items-center justify-between mb-3">
            <span
              class="text-sm font-medium text-white flex items-center gap-2"
            >
              <UIcon name="i-lucide-coins" class="w-4 h-4 text-amber-500" />
              Créditos Utilizados
            </span>
            <span class="text-sm text-zinc-400">
              {{ subscription.creditsTotal - subscription.creditsRemaining }} /
              {{ subscription.creditsTotal }}
            </span>
          </div>
          <div class="w-full h-3 bg-zinc-800 rounded-full overflow-hidden mb-3">
            <div
              class="h-full transition-all duration-500 ease-out rounded-full"
              :class="
                creditsPercentage > 20
                  ? 'bg-gradient-to-r from-indigo-500 to-cyan-400'
                  : 'bg-amber-500'
              "
              :style="{ width: `${100 - creditsPercentage}%` }"
            />
          </div>
          <div class="flex items-center justify-between">
            <span class="text-xs text-zinc-500">
              {{ subscription.creditsRemaining }} créditos restantes
            </span>
            <NuxtLink
              to="/pricing"
              class="text-xs text-indigo-400 hover:text-indigo-300 transition-colors flex items-center gap-1"
            >
              Obtener más <UIcon name="i-lucide-arrow-right" class="w-3 h-3" />
            </NuxtLink>
          </div>
        </div>
      </div>

      <!-- Plan Comparison -->
      <div class="glass-panel p-6 mb-6">
        <h3 class="font-semibold text-white mb-6">Compara los Planes</h3>

        <div class="overflow-x-auto">
          <table class="w-full text-sm">
            <thead>
              <tr class="border-b border-white/10">
                <th class="text-left py-3 font-medium text-zinc-500">
                  Característica
                </th>
                <th class="text-center py-3 font-medium text-white">Gratis</th>
                <th class="text-center py-3 font-medium text-indigo-400">
                  Pro
                </th>
                <th class="text-center py-3 font-medium text-white">
                  Business
                </th>
              </tr>
            </thead>
            <tbody class="divide-y divide-white/5">
              <tr>
                <td class="py-3 text-zinc-400">Créditos/mes</td>
                <td class="py-3 text-center text-white">10</td>
                <td class="py-3 text-center text-indigo-400 font-bold">100</td>
                <td class="py-3 text-center text-white">500</td>
              </tr>
              <tr>
                <td class="py-3 text-zinc-400">Calidad de descarga</td>
                <td class="py-3 text-center text-white">HD</td>
                <td class="py-3 text-center text-indigo-400 font-bold">4K</td>
                <td class="py-3 text-center text-white">4K</td>
              </tr>
              <tr>
                <td class="py-3 text-zinc-400">Modos disponibles</td>
                <td class="py-3 text-center text-white">1</td>
                <td class="py-3 text-center text-indigo-400 font-bold">
                  Todos
                </td>
                <td class="py-3 text-center text-white">Todos</td>
              </tr>
              <tr>
                <td class="py-3 text-zinc-400">Acceso API</td>
                <td class="py-3 text-center">
                  <UIcon
                    name="i-lucide-x"
                    class="w-4 h-4 text-zinc-600 mx-auto"
                  />
                </td>
                <td class="py-3 text-center">
                  <UIcon
                    name="i-lucide-x"
                    class="w-4 h-4 text-zinc-600 mx-auto"
                  />
                </td>
                <td class="py-3 text-center">
                  <UIcon
                    name="i-lucide-check"
                    class="w-4 h-4 text-green-500 mx-auto"
                  />
                </td>
              </tr>
              <tr>
                <td class="py-3 text-zinc-400">Soporte</td>
                <td class="py-3 text-center text-white">Email</td>
                <td class="py-3 text-center text-indigo-400 font-bold">
                  Prioritario
                </td>
                <td class="py-3 text-center text-white">Dedicado</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <!-- Usage History -->
      <div class="glass-panel p-6">
        <h3 class="font-semibold text-white mb-6 flex items-center gap-2">
          <UIcon name="i-lucide-history" class="w-5 h-5 text-indigo-400" />
          Historial de Uso
        </h3>

        <div
          v-if="usageHistory.length === 0"
          class="text-center py-8 text-zinc-500"
        >
          No hay actividad reciente
        </div>

        <div v-else class="divide-y divide-white/5">
          <div
            v-for="(item, index) in usageHistory"
            :key="index"
            class="flex items-center justify-between py-3 hover:bg-white/5 px-2 -mx-2 rounded-lg transition-colors"
          >
            <div class="flex items-center gap-3">
              <div
                class="w-8 h-8 bg-indigo-500/10 rounded-lg flex items-center justify-center border border-indigo-500/20"
              >
                <UIcon name="i-lucide-image" class="w-4 h-4 text-indigo-400" />
              </div>
              <div>
                <p class="text-sm font-medium text-white">
                  {{ item.description }}
                </p>
                <p class="text-xs text-zinc-500">
                  {{ formatDateTime(item.date) }}
                </p>
              </div>
            </div>
            <span class="text-sm text-zinc-500">
              -{{ item.credits }} crédito
            </span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
