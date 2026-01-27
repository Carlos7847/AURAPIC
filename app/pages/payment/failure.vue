<script setup lang="ts">
definePageMeta({
  layout: "auth",
});

useSeoMeta({
  title: "Pago Fallido — AuraPic",
  robots: "noindex",
});

// const router = useRouter();
const localePath = useLocalePath();
</script>

<template>
  <div class="min-h-screen bg-zinc-950 flex items-center justify-center p-6">
    <div class="max-w-md w-full text-center">
      <!-- Error Icon -->
      <div
        class="w-20 h-20 mx-auto mb-6 bg-red-500/10 rounded-full flex items-center justify-center ring-4 ring-red-500/20"
      >
        <svg
          class="w-10 h-10 text-red-500"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            stroke-width="2"
            d="M6 18L18 6M6 6l12 12"
          />
        </svg>
      </div>

      <!-- Error Message -->
      <h1 class="text-3xl font-bold text-white mb-2">Pago no completado</h1>

      <p class="text-zinc-400 mb-8">
        No pudimos procesar tu pago. Por favor, intenta nuevamente.
      </p>

      <!-- Possible Reasons -->
      <div
        class="bg-white/5 border border-white/10 rounded-xl p-6 mb-6 text-left"
      >
        <h3
          class="text-sm font-semibold text-white mb-3 flex items-center gap-2"
        >
          <span class="material-symbols-outlined text-lg">info</span>
          Posibles causas
        </h3>
        <ul class="space-y-2 text-sm text-zinc-400">
          <li class="flex items-start gap-2">
            <span class="material-symbols-outlined text-xs mt-0.5"
              >chevron_right</span
            >
            <span>Tarjeta rechazada o sin fondos</span>
          </li>
          <li class="flex items-start gap-2">
            <span class="material-symbols-outlined text-xs mt-0.5"
              >chevron_right</span
            >
            <span>Datos de pago incorrectos</span>
          </li>
          <li class="flex items-start gap-2">
            <span class="material-symbols-outlined text-xs mt-0.5"
              >chevron_right</span
            >
            <span>El pago fue cancelado manualmente</span>
          </li>
          <li class="flex items-start gap-2">
            <span class="material-symbols-outlined text-xs mt-0.5"
              >chevron_right</span
            >
            <span>Error temporal del proveedor de pagos</span>
          </li>
        </ul>
      </div>

      <!-- Actions -->
      <div class="space-y-3">
        <NuxtLink :to="localePath('/pricing')" class="block">
          <button
            class="w-full px-6 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-medium transition-colors flex items-center justify-center gap-2 shadow-lg shadow-indigo-500/20"
          >
            <span class="material-symbols-outlined text-xl">refresh</span>
            Intentar de Nuevo
          </button>
        </NuxtLink>

        <NuxtLink :to="localePath('/app')" class="block">
          <button
            class="w-full px-6 py-3 rounded-xl border border-white/10 text-zinc-300 hover:bg-white/5 hover:text-white font-medium transition-colors flex items-center justify-center gap-2"
          >
            <span class="material-symbols-outlined text-xl">dashboard</span>
            Volver al Dashboard
          </button>
        </NuxtLink>
      </div>

      <!-- Support Link -->
      <p class="text-zinc-500 text-sm mt-6">
        ¿Necesitas ayuda?
        <a
          href="mailto:support@aurapic.com"
          class="text-indigo-400 hover:text-indigo-300 underline"
        >
          Contacta a soporte
        </a>
      </p>
    </div>
  </div>
</template>
