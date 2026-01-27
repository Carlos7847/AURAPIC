<script setup lang="ts">
interface Props {
  number: string;
  label: string;
  title: string;
}

defineProps<Props>();
</script>

<template>
  <div
    class="flex flex-col md:flex-row justify-between items-start md:items-end px-6 lg:px-12 py-16 border-b border-black bg-white"
  >
    <div class="mb-4 md:mb-0">
      <span
        class="font-mono text-gray-500 flex items-center gap-2 mb-3 text-xs uppercase tracking-widest"
      >
        {{ number }} / {{ label }}
      </span>
      <h2
        class="text-5xl md:text-7xl font-black tracking-tighter text-black uppercase leading-none"
      >
        {{ title }}
      </h2>
    </div>
    <div class="hidden md:flex gap-4">
      <slot name="tags" />
    </div>
  </div>
</template>
