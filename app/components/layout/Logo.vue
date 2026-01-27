<script setup lang="ts">
defineProps<{
  class?: string;
}>();
</script>

<template>
  <div :class="['flex items-center gap-2', $props.class]">
    <!-- Icon -->
    <div
      class="relative flex items-center justify-center w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-blue-600 shadow-lg shadow-blue-500/25"
    >
      <UIcon name="i-lucide-sparkles" class="w-5 h-5 text-white" />
    </div>
    <!-- Text -->
    <span class="font-bold text-xl tracking-tight">
      <span class="text-gray-900 dark:text-white">Aura</span>
      <span class="text-blue-600 dark:text-blue-400">Pic</span>
    </span>
  </div>
</template>
