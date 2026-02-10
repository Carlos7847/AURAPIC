<script setup lang="ts">
import { useTimeAgo } from "@vueuse/core";

definePageMeta({
  layout: "dashboard",
  middleware: "auth",
});

useSeoMeta({
  title: "Suscripción y Créditos — AuraPic",
  robots: "noindex",
});

const localePath = useLocalePath();
const { user } = useAuth();
const {
  subscription,
  fetchSubscription,
  loading: billingLoading,
} = useBilling();
const {
  paymentHistory,
  fetchPaymentHistory,
  loading: paymentsLoading,
} = usePayments();
const { jobs, fetchJobs } = useJobs();

// Fetch all data on mount
onMounted(async () => {
  await Promise.all([
    fetchSubscription(),
    fetchPaymentHistory(),
    fetchJobs({ limit: 10 }),
  ]);
});

// Computed values
const credits = computed(
  () => subscription.value?.creditsRemaining ?? user.value?.credits ?? 0,
);
const hasTransactions = computed(() => paymentHistory.value.length > 0);

// Map jobs to usage history format
const usageHistory = computed(() => {
  return jobs.value.slice(0, 10).map((job) => ({
    id: job.id,
    date: new Date(job.createdAt),
    credits: 1, // Assume 1 credit per job
    description: job.originalFilename || "Procesamiento de imagen",
    status: job.status,
  }));
});

function formatCurrency(amount: number, currency: string) {
  return new Intl.NumberFormat("es-PE", {
    style: "currency",
    currency: currency || "PEN",
  }).format(amount);
}

function formatDate(dateString: string) {
  return new Date(dateString).toLocaleDateString("es-ES", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

function getStatusBadge(status: string) {
  const badges = {
    APPROVED: {
      label: "Aprobado",
      class: "bg-green-100 text-green-800 border-green-200",
    },
    PENDING: {
      label: "Pendiente",
      class: "bg-yellow-100 text-yellow-800 border-yellow-200",
    },
    IN_PROCESS: {
      label: "En proceso",
      class: "bg-blue-100 text-blue-800 border-blue-200",
    },
    REJECTED: {
      label: "Rechazado",
      class: "bg-red-100 text-red-800 border-red-200",
    },
    CANCELLED: {
      label: "Cancelado",
      class: "bg-gray-100 text-gray-800 border-gray-200",
    },
    REFUNDED: {
      label: "Reembolsado",
      class: "bg-gray-100 text-gray-800 border-gray-200",
    },
  };
  return badges[status as keyof typeof badges] || badges.PENDING;
}
</script>

<template>
  <div class="max-w-5xl mx-auto">
    <!-- Header -->
    <div class="mb-8">
      <h1 class="text-4xl font-black uppercase tracking-tight mb-2">
        Créditos y Facturación
      </h1>
      <p class="text-gray-600 font-medium">
        Gestiona tus créditos, historial de compras y uso de la plataforma.
      </p>
    </div>

    <!-- Loading State -->
    <div
      v-if="billingLoading && !subscription"
      class="border border-black p-12 text-center"
    >
      <div class="inline-block animate-spin text-4xl">⚙</div>
      <p class="mt-4 text-sm font-bold uppercase">Cargando...</p>
    </div>

    <div v-else class="space-y-6">
      <!-- Credits Overview -->
      <div class="border border-black p-6 bg-white">
        <div class="flex items-start justify-between">
          <div>
            <p
              class="text-xs font-bold uppercase tracking-wider text-gray-600 mb-1"
            >
              Créditos Disponibles
            </p>
            <p class="text-6xl font-black tracking-tighter">{{ credits }}</p>
            <p class="text-sm font-bold text-gray-600 mt-1 uppercase">
              Créditos Restantes
            </p>
          </div>
          <NuxtLink :to="localePath('/pricing')">
            <button
              class="bg-black text-white px-6 py-3 text-sm font-bold uppercase tracking-wide hover:bg-gray-800 transition-colors"
            >
              Comprar Más
            </button>
          </NuxtLink>
        </div>
      </div>

      <!-- Purchase History -->
      <div class="border border-black p-6 bg-white">
        <h2
          class="text-sm font-bold uppercase tracking-wider mb-6 flex items-center gap-2"
        >
          <span
            class="bg-black text-white w-6 h-6 flex items-center justify-center text-xs"
          >
            $
          </span>
          Historial de Compras
        </h2>

        <div
          v-if="paymentsLoading && paymentHistory.length === 0"
          class="text-center py-8"
        >
          <div class="inline-block animate-spin text-2xl">⚙</div>
        </div>

        <div
          v-else-if="!hasTransactions"
          class="text-center py-12 border border-dashed border-gray-300"
        >
          <p class="text-gray-500 font-medium mb-4">
            No has realizado ninguna compra aún
          </p>
          <NuxtLink :to="localePath('/pricing')">
            <button
              class="border border-black px-4 py-2 text-sm font-bold uppercase hover:bg-gray-50 transition-colors"
            >
              Ver Paquetes
            </button>
          </NuxtLink>
        </div>

        <div v-else class="space-y-3">
          <div
            v-for="transaction in paymentHistory"
            :key="transaction.id"
            class="border border-gray-200 p-4 hover:bg-gray-50 transition-colors flex items-center justify-between"
          >
            <div class="flex-1">
              <div class="flex items-center gap-3 mb-2">
                <p class="font-bold text-sm">
                  {{ transaction.creditPackage?.name || "Paquete de Créditos" }}
                </p>
                <span
                  class="text-[10px] font-bold px-2 py-1 rounded border uppercase"
                  :class="getStatusBadge(transaction.status).class"
                >
                  {{ getStatusBadge(transaction.status).label }}
                </span>
              </div>
              <div class="text-xs text-gray-600 space-y-1">
                <p>
                  <span class="font-bold">Créditos:</span>
                  {{ transaction.creditsAmount }}
                </p>
                <p>
                  <span class="font-bold">Fecha:</span>
                  {{ formatDate(transaction.createdAt) }}
                </p>
              </div>
            </div>
            <div class="text-right">
              <p class="text-xl font-black">
                {{ formatCurrency(transaction.amount, transaction.currency) }}
              </p>
              <p class="text-[10px] uppercase font-bold text-gray-500">
                {{ transaction.providerCode }}
              </p>
            </div>
          </div>
        </div>
      </div>

      <!-- Usage History -->
      <div class="border border-black p-6 bg-white">
        <h2
          class="text-sm font-bold uppercase tracking-wider mb-6 flex items-center gap-2"
        >
          <span
            class="bg-black text-white w-6 h-6 flex items-center justify-center text-xs"
          >
            📊
          </span>
          Historial de Uso
        </h2>

        <div
          v-if="usageHistory.length === 0"
          class="text-center py-12 border border-dashed border-gray-300"
        >
          <p class="text-gray-500 font-medium">No hay actividad reciente</p>
        </div>

        <div v-else class="divide-y divide-gray-200">
          <div
            v-for="item in usageHistory"
            :key="item.id"
            class="py-3 flex items-center justify-between hover:bg-gray-50 px-2 -mx-2 transition-colors"
          >
            <div class="flex items-center gap-3">
              <div
                class="w-8 h-8 bg-gray-100 border border-gray-200 flex items-center justify-center"
              >
                <span class="text-xs">📷</span>
              </div>
              <div>
                <p class="text-sm font-bold">{{ item.description }}</p>
                <p class="text-xs text-gray-500">
                  {{ useTimeAgo(item.date).value }}
                </p>
              </div>
            </div>
            <span class="text-xs font-bold text-gray-600">
              -{{ item.credits }} crédito
            </span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
