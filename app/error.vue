<script setup lang="ts">
import type { NuxtError } from "#app";

// Props
const props = defineProps({
  error: {
    type: Object as () => NuxtError,
    required: true,
  },
});

// Utils
const localePath = useLocalePath();

const handleError = () => {
  clearError({ redirect: localePath("/") });
};

// Computed
const statusCode = computed(() => props.error.statusCode);
const is404 = computed(() => statusCode.value === 404);

const title = computed(() => {
  if (is404.value) return "Página no encontrada";
  return "Error del Sistema";
});

const message = computed(() => {
  if (is404.value)
    return "La página que buscas no existe o ha sido movida a otro universo.";
  return "Ocurrió un error inesperado al procesar tu solicitud. Nuestro equipo ha sido notificado.";
});
</script>

<template>
  <div
    class="min-h-screen flex flex-col items-center justify-center p-6 bg-zinc-950 text-white relative overflow-hidden"
  >
    <!-- Background Elements -->
    <div
      class="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-indigo-500/10 via-zinc-950 to-zinc-950 pointer-events-none"
    />
    <div
      class="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-indigo-500/20 to-transparent"
    />
    <div
      class="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-indigo-500/20 to-transparent"
    />

    <div class="relative z-10 max-w-lg w-full text-center">
      <!-- Icon/Status -->
      <div class="mb-8 relative inline-block">
        <div
          class="absolute inset-0 bg-indigo-500 blur-2xl opacity-20 rounded-full"
        />
        <div
          class="relative w-24 h-24 mx-auto bg-zinc-900 rounded-3xl border border-white/10 flex items-center justify-center shadow-2xl"
        >
          <span class="text-4xl font-mono font-bold text-indigo-500">{{
            statusCode
          }}</span>
        </div>
      </div>

      <!-- Content -->
      <h1
        class="text-4xl md:text-5xl font-bold mb-4 tracking-tight bg-clip-text text-transparent bg-gradient-to-b from-white to-white/60"
      >
        {{ title }}
      </h1>
      <p class="text-lg text-zinc-400 mb-8 leading-relaxed">
        {{ message }}
      </p>

      <!-- Actions -->
      <div class="flex flex-col sm:flex-row gap-4 justify-center">
        <button
          class="px-8 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-medium transition-all shadow-lg shadow-indigo-500/20 hover:shadow-indigo-500/40 flex items-center justify-center gap-2"
          @click="handleError"
        >
          <UIcon name="i-lucide-home" class="w-5 h-5" />
          Volver al Inicio
        </button>

        <button
          v-if="!is404"
          class="px-8 py-3 rounded-xl bg-white/5 hover:bg-white/10 text-white font-medium transition-all border border-white/10 flex items-center justify-center gap-2"
          @click="clearError()"
        >
          <UIcon name="i-lucide-refresh-cw" class="w-5 h-5" />
          Reintentar
        </button>
      </div>

      <!-- Support -->
      <div class="mt-12 pt-8 border-t border-white/5">
        <p class="text-sm text-zinc-600">
          Si el problema persiste, contacta a
          <a
            href="mailto:support@aurapic.com"
            class="text-indigo-400 hover:underline"
            >soporte</a
          >.
        </p>
      </div>
    </div>
  </div>
</template>
