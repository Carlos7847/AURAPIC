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
  <div
    class="glass-panel p-8 text-center relative overflow-hidden border-2 border-black"
  >
    <div
      class="inline-flex items-center justify-center w-14 h-14 rounded-full bg-green-50 mb-6 border-2 border-green-600"
    >
      <UIcon name="i-lucide-check" class="w-7 h-7 text-green-600" />
    </div>

    <h2 class="text-2xl font-black text-black mb-8 uppercase tracking-tight">
      ¡Resultados Listos!
    </h2>

    <!-- Before/After comparison -->
    <div class="grid md:grid-cols-2 gap-8 max-w-2xl mx-auto mb-8">
      <div class="group">
        <div class="mb-3 flex items-center justify-center gap-2">
          <span
            class="text-xs font-bold text-gray-500 uppercase tracking-wider"
          >
            Original
          </span>
        </div>
        <div
          class="relative rounded-xl overflow-hidden border-2 border-gray-300 aspect-square bg-gray-50"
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
          <span class="text-xs font-bold text-black uppercase tracking-wider">
            AuraPic AI
          </span>
          <UIcon name="i-lucide-sparkles" class="w-3 h-3 text-black" />
        </div>
        <div
          class="relative rounded-xl overflow-hidden border-2 border-black aspect-square bg-gray-50"
        >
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
        class="px-8 py-3 rounded-lg font-bold text-white bg-black hover:bg-gray-800 transition-all flex items-center justify-center gap-2 uppercase tracking-wide shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:shadow-none hover:translate-x-[2px] hover:translate-y-[2px]"
        @click="$emit('download')"
      >
        <UIcon name="i-lucide-download" class="w-5 h-5" />
        Descargar HD
      </button>

      <button
        class="px-8 py-3 rounded-lg font-bold text-black border-2 border-black hover:bg-gray-50 transition-all flex items-center justify-center gap-2 uppercase tracking-wide"
        @click="$emit('reset')"
      >
        <UIcon name="i-lucide-refresh-ccw" class="w-4 h-4" />
        Procesar Otra
      </button>
    </div>
  </div>
</template>
