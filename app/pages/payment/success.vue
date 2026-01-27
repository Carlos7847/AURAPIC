<script setup lang="ts">
definePageMeta({
  layout: "auth", // Simple layout without dashboard sidebar
});

useSeoMeta({
  title: "Pago Exitoso — AuraPic",
  robots: "noindex",
});

const router = useRouter();
const localePath = useLocalePath();
const { user, fetchUserProfile } = useAuth();
const { connect, disconnect, creditsUpdated, isConnected, latestUpdate } =
  useCreditNotifications();

// State
const loading = ref(true);
const showSuccess = ref(false);
const initialCredits = ref(0);
const pollingInterval = ref<NodeJS.Timeout | null>(null);
const wsTimeout = ref<NodeJS.Timeout | null>(null);

onMounted(async () => {
  // 1. Get initial credit count
  await fetchUserProfile();
  initialCredits.value = user.value?.credits || 0;

  // 2. Connect to WebSocket for real-time updates
  connect();

  // 3. Set timeout for WebSocket - fallback to polling after 10s
  wsTimeout.value = setTimeout(() => {
    if (!creditsUpdated.value) {
      console.warn("⚠️ WebSocket timeout, falling back to polling");
      startPolling();
    }
  }, 10000);

  // 4. Watch for credit updates via WebSocket
  watch(creditsUpdated, (updated) => {
    if (updated) {
      handleCreditsReceived();
    }
  });
});

onUnmounted(() => {
  cleanup();
});

function handleCreditsReceived() {
  // Clear timeouts and intervals
  if (wsTimeout.value) {
    clearTimeout(wsTimeout.value);
    wsTimeout.value = null;
  }
  if (pollingInterval.value) {
    clearInterval(pollingInterval.value);
    pollingInterval.value = null;
  }

  // Show success state
  loading.value = false;
  showSuccess.value = true;

  // Auto-redirect to dashboard after 3 seconds
  setTimeout(() => {
    router.push(localePath("/app"));
  }, 3000);
}

// Fallback: Polling if WebSocket fails or times out
function startPolling() {
  let attempts = 0;
  const maxAttempts = 10; // Max 30 seconds (10 * 3s)

  pollingInterval.value = setInterval(async () => {
    attempts++;

    await fetchUserProfile();

    // Check if credits were updated
    if (user.value && user.value.credits > initialCredits.value) {
      handleCreditsReceived();
      return;
    }

    // Stop after max attempts
    if (attempts >= maxAttempts) {
      if (pollingInterval.value) {
        clearInterval(pollingInterval.value);
      }
      loading.value = false;
      // Could show error message here
    }
  }, 3000);
}

function cleanup() {
  if (wsTimeout.value) clearTimeout(wsTimeout.value);
  if (pollingInterval.value) clearInterval(pollingInterval.value);
  disconnect();
}

// Computed values
const creditsAdded = computed(() => {
  if (latestUpdate.value) {
    return latestUpdate.value.creditsAdded;
  }
  return (user.value?.credits || 0) - initialCredits.value;
});

const totalCredits = computed(() => user.value?.credits || 0);
</script>

<template>
  <div class="min-h-screen bg-zinc-950 flex items-center justify-center p-6">
    <div class="max-w-md w-full">
      <!-- Loading State -->
      <div v-if="loading" class="text-center">
        <div class="w-16 h-16 mx-auto mb-6 relative">
          <div class="absolute inset-0 rounded-full border-4 border-white/10" />
          <div
            class="absolute inset-0 rounded-full border-4 border-indigo-500 border-t-transparent animate-spin"
          />
        </div>

        <h2 class="text-2xl font-bold text-white mb-3">
          Procesando tu pago...
        </h2>

        <p class="text-zinc-400 mb-4">
          Estamos confirmando tu pago con Mercado Pago
        </p>

        <!-- WebSocket Status -->
        <div class="flex items-center justify-center gap-2 text-sm">
          <div
            class="w-2 h-2 rounded-full"
            :class="
              isConnected ? 'bg-green-500 animate-pulse' : 'bg-yellow-500'
            "
          />
          <span class="text-zinc-500">
            {{ isConnected ? "Conexión activa" : "Conectando..." }}
          </span>
        </div>

        <p v-if="!isConnected" class="text-yellow-500 text-xs mt-2">
          ⚠️ Usando método alternativo de verificación
        </p>
      </div>

      <!-- Success State -->
      <div v-else-if="showSuccess" class="text-center">
        <!-- Success Icon -->
        <div
          class="w-20 h-20 mx-auto mb-6 bg-green-500/10 rounded-full flex items-center justify-center ring-4 ring-green-500/20"
        >
          <svg
            class="w-10 h-10 text-green-500"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M5 13l4 4L19 7"
            />
          </svg>
        </div>

        <!-- Success Message -->
        <h1 class="text-3xl font-bold text-white mb-2">¡Pago exitoso!</h1>

        <p class="text-zinc-400 mb-8">
          Tu compra se ha procesado correctamente
        </p>

        <!-- Credits Info -->
        <div class="bg-white/5 border border-white/10 rounded-xl p-6 mb-6">
          <div
            class="flex items-center justify-between mb-4 pb-4 border-b border-white/10"
          >
            <span class="text-zinc-400 text-sm">Créditos agregados</span>
            <span class="text-2xl font-bold text-green-500"
              >+{{ creditsAdded }}</span
            >
          </div>
          <div class="flex items-center justify-between">
            <span class="text-zinc-400 text-sm">Total de créditos</span>
            <span class="text-2xl font-bold text-white">{{
              totalCredits
            }}</span>
          </div>
        </div>

        <!-- Actions -->
        <button
          class="w-full px-6 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-medium transition-colors flex items-center justify-center gap-2 shadow-lg shadow-indigo-500/20"
          @click="router.push(localePath('/app'))"
        >
          <span class="material-symbols-outlined text-xl">dashboard</span>
          Ir al Dashboard
        </button>

        <p class="text-zinc-500 text-xs mt-4">
          Redirigiendo automáticamente en 3 segundos...
        </p>
      </div>
    </div>
  </div>
</template>
