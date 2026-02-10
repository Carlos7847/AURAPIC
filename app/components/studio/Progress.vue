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
  <div class="glass-panel p-6 animate-pulse-glow">
    <div class="flex items-center gap-4 mb-4">
      <div
        class="w-10 h-10 bg-indigo-500/10 rounded-full flex items-center justify-center"
      >
        <UIcon
          name="i-lucide-cpu"
          class="w-5 h-5 text-indigo-400 animate-pulse"
        />
      </div>
      <div class="flex-1">
        <p class="font-medium text-white mb-1">
          {{ status }}
        </p>
        <p class="text-sm text-zinc-500">{{ progress }}% completado</p>
      </div>
    </div>
    <div class="w-full h-1.5 bg-zinc-800 rounded-full overflow-hidden">
      <div
        class="h-full bg-gradient-to-r from-indigo-500 to-cyan-400 transition-all duration-300"
        :style="{ width: `${progress}%` }"
      />
    </div>
  </div>
</template>
