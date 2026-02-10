<script setup lang="ts">
// Global setup - Fonts are managed by @nuxt/fonts
const isDev = import.meta.env.DEV;
</script>

<template>
  <div
    class="min-h-screen text-[var(--text-primary)] transition-colors duration-300"
  >
    <NuxtErrorBoundary>
      <NuxtLayout>
        <NuxtPage />
      </NuxtLayout>

      <template #error="{ error, clearError }">
        <div
          class="min-h-screen flex items-center justify-center p-4 bg-zinc-950 text-white"
        >
          <div class="text-center max-w-md">
            <h2 class="text-2xl font-bold mb-4 text-red-500">Algo salió mal</h2>
            <p class="text-zinc-400 mb-6">
              Ha ocurrido un error inesperado en la interfaz.
            </p>
            <button
              class="px-6 py-2 bg-white text-black rounded-lg font-medium hover:bg-gray-200 transition-colors"
              @click="clearError()"
            >
              Restaurar aplicación
            </button>
            <div
              v-if="isDev"
              class="mt-4 text-left p-4 bg-red-950/30 rounded-lg text-xs font-mono text-red-200 overflow-auto max-h-48"
            >
              {{ error }}
            </div>
          </div>
        </div>
      </template>
    </NuxtErrorBoundary>
  </div>
</template>
