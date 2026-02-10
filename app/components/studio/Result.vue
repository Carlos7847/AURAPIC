<script setup lang="ts">
/**
 * Component for displaying and downloading processing results
 */
interface Props {
  originalImage: string;
  resultImage: string;
  jobId: string;
}

interface Emits {
  (e: "download" | "reset"): void;
}

defineProps<Props>();
defineEmits<Emits>();
</script>

<template>
  <div class="glass-panel p-8 text-center relative overflow-hidden">
    <div
      class="absolute inset-0 bg-gradient-to-b from-green-500/5 to-transparent pointer-events-none"
    />

    <div
      class="inline-flex items-center justify-center w-12 h-12 rounded-full bg-green-500/10 mb-6 ring-1 ring-green-500/20"
    >
      <UIcon name="i-lucide-check" class="w-6 h-6 text-green-500" />
    </div>

    <h2 class="text-2xl font-bold text-white mb-8">¡Resultados Listos!</h2>

    <!-- Before/After comparison -->
    <div class="grid md:grid-cols-2 gap-8 max-w-2xl mx-auto mb-8">
      <div class="group">
        <div class="mb-3 flex items-center justify-center gap-2">
          <span
            class="text-xs font-medium text-zinc-500 uppercase tracking-wider"
            >Original</span
          >
        </div>
        <div
          class="relative rounded-2xl overflow-hidden border border-white/10 aspect-square bg-zinc-900/50"
        >
          <img
            :src="originalImage"
            alt="Original"
            class="w-full h-full object-contain p-4 group-hover:scale-105 transition-transform duration-500"
          />
        </div>
      </div>

      <div class="group">
        <div class="mb-3 flex items-center justify-center gap-2">
          <span
            class="text-xs font-medium text-indigo-400 uppercase tracking-wider"
            >AuraPic AI</span
          >
          <UIcon name="i-lucide-sparkles" class="w-3 h-3 text-indigo-400" />
        </div>
        <div
          class="relative rounded-2xl overflow-hidden border border-indigo-500/30 aspect-square bg-gradient-to-br from-indigo-500/5 to-violet-500/5 shadow-2xl shadow-indigo-500/10"
        >
          <div
            class="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20"
          />
          <img
            :src="resultImage"
            alt="Resultado"
            class="w-full h-full object-contain p-4 relative z-10 group-hover:scale-105 transition-transform duration-500"
          />
        </div>
      </div>
    </div>

    <!-- Actions -->
    <div class="flex flex-col sm:flex-row justify-center gap-4">
      <button
        class="px-8 py-3 rounded-xl font-medium text-white shadow-lg bg-gradient-to-r from-indigo-500 to-indigo-600 hover:shadow-indigo-500/25 hover:-translate-y-0.5 transition-all flex items-center justify-center gap-2"
        @click="$emit('download')"
      >
        <UIcon name="i-lucide-download" class="w-5 h-5" />
        Descargar HD
      </button>

      <button
        class="px-8 py-3 rounded-xl font-medium text-zinc-300 border border-white/10 hover:bg-white/5 hover:text-white transition-all flex items-center justify-center gap-2"
        @click="$emit('reset')"
      >
        <UIcon name="i-lucide-refresh-ccw" class="w-4 h-4" />
        Procesar Otra
      </button>
    </div>
  </div>
</template>
