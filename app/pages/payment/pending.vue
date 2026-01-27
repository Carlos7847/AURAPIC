<script setup lang="ts">
definePageMeta({
  layout: "auth",
});

useSeoMeta({
  title: "Pago Pendiente — AuraPic",
  robots: "noindex",
});

const localePath = useLocalePath();
</script>

<template>
  <div class="min-h-screen bg-zinc-950 flex items-center justify-center p-6">
    <div class="max-w-md w-full text-center">
      <!-- Pending Icon -->
      <div
        class="w-20 h-20 mx-auto mb-6 bg-amber-500/10 rounded-full flex items-center justify-center ring-4 ring-amber-500/20"
      >
        <svg
          class="w-10 h-10 text-amber-500"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            stroke-width="2"
            d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
          />
        </svg>
      </div>

      <!-- Pending Message -->
      <h1 class="text-3xl font-bold text-white mb-2">Pago pendiente</h1>

      <p class="text-zinc-400 mb-8">
        Tu pago está siendo procesado. Recibirás los créditos cuando se
        confirme.
      </p>

      <!-- Info Box -->
      <div
        class="bg-white/5 border border-white/10 rounded-xl p-6 mb-6 text-left"
      >
        <h3
          class="text-sm font-semibold text-white mb-3 flex items-center gap-2"
        >
          <span class="material-symbols-outlined text-lg">schedule</span>
          ¿Qué significa esto?
        </h3>
        <div class="space-y-3 text-sm text-zinc-400">
          <p>
            Algunos métodos de pago requieren verificación manual o confirmación
            bancaria:
          </p>
          <ul class="space-y-2 ml-4">
            <li class="flex items-start gap-2">
              <span class="material-symbols-outlined text-xs mt-0.5"
                >fiber_manual_record</span
              >
              <span>Transferencia bancaria</span>
            </li>
            <li class="flex items-start gap-2">
              <span class="material-symbols-outlined text-xs mt-0.5"
                >fiber_manual_record</span
              >
              <span>Pago en efectivo (Pago Fácil, Rapipago)</span>
            </li>
            <li class="flex items-start gap-2">
              <span class="material-symbols-outlined text-xs mt-0.5"
                >fiber_manual_record</span
              >
              <span>Verificación adicional del banco</span>
            </li>
          </ul>
          <p class="pt-2 border-t border-white/10 text-indigo-400">
            Te notificaremos por email cuando tu pago se confirme.
          </p>
        </div>
      </div>

      <!-- Timeline -->
      <div
        class="bg-white/5 border border-white/10 rounded-xl p-6 mb-6 text-left"
      >
        <h3 class="text-sm font-semibold text-white mb-4">Tiempo estimado</h3>
        <div class="space-y-3 text-sm">
          <div class="flex items-center gap-3">
            <div
              class="w-8 h-8 rounded-full bg-amber-500/20 flex items-center justify-center shrink-0"
            >
              <span class="material-symbols-outlined text-sm text-amber-500"
                >schedule</span
              >
            </div>
            <div>
              <p class="text-white font-medium">Transferencia bancaria</p>
              <p class="text-zinc-500 text-xs">1-2 días hábiles</p>
            </div>
          </div>
          <div class="flex items-center gap-3">
            <div
              class="w-8 h-8 rounded-full bg-amber-500/20 flex items-center justify-center shrink-0"
            >
              <span class="material-symbols-outlined text-sm text-amber-500"
                >store</span
              >
            </div>
            <div>
              <p class="text-white font-medium">Pago en efectivo</p>
              <p class="text-zinc-500 text-xs">Inmediato después del pago</p>
            </div>
          </div>
        </div>
      </div>

      <!-- Actions -->
      <NuxtLink :to="localePath('/app')" class="block">
        <button
          class="w-full px-6 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-medium transition-colors flex items-center justify-center gap-2 shadow-lg shadow-indigo-500/20"
        >
          <span class="material-symbols-outlined text-xl">dashboard</span>
          Volver al Dashboard
        </button>
      </NuxtLink>

      <!-- Support -->
      <p class="text-zinc-500 text-sm mt-6">
        ¿Preguntas sobre tu pago?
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
