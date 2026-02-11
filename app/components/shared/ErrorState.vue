<script setup lang="ts">
interface Props {
  error: string;
  retryFn?: () => unknown;
  retryLabel?: string;
}

withDefaults(defineProps<Props>(), {
  retryLabel: "Re intentar",
});
</script>

<template>
  <div class="p-12 bg-white rounded-2xl border border-gray-200 text-center">
    <UIcon
      name="i-lucide-alert-circle"
      class="w-10 h-10 text-red-500 mx-auto mb-4"
    />
    <p class="text-gray-700 font-medium mb-4">{{ error }}</p>
    <button
      v-if="retryFn"
      class="px-6 py-2.5 bg-black text-white font-semibold text-sm rounded-lg hover:bg-gray-800 transition-colors"
      @click="retryFn"
    >
      {{ retryLabel }}
    </button>
  </div>
</template>
