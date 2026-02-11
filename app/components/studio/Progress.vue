<script setup lang="ts">
/**
 * Component for displaying processing status and progress bar
 */
interface Props {
  status: string;
  progress: number;
}

defineProps<Props>();
</script>

<template>
  <div class="glass-panel p-6 animate-pulse-glow border-2 border-black">
    <div class="flex items-center gap-4 mb-4">
      <div
        class="w-10 h-10 bg-gray-100 border-2 border-black rounded-full flex items-center justify-center"
      >
        <UIcon name="i-lucide-cpu" class="w-5 h-5 text-black animate-pulse" />
      </div>
      <div class="flex-1">
        <p class="font-bold text-black mb-1">
          {{ status }}
        </p>
        <p class="text-sm text-gray-500 font-medium">
          {{ progress }}% completado
        </p>
      </div>
    </div>
    <div class="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
      <div
        class="h-full bg-black rounded-full transition-all duration-300"
        :style="{ width: `${progress}%` }"
      />
    </div>
  </div>
</template>
