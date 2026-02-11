<script setup lang="ts">
/**
 * Component for selecting processing mode
 */
export interface ProcessingMode {
  id: string;
  name: string;
  description: string;
  icon: string;
  available: boolean;
  comingSoon?: boolean;
}

interface Props {
  modes: ProcessingMode[];
}

interface Emits {
  (e: "update:modelValue", value: string): void;
}

defineProps<Props>();
defineEmits<Emits>();

const selectedMode = defineModel<string>({ required: true });
</script>

<template>
  <div class="space-y-4">
    <label
      class="text-sm font-bold uppercase tracking-wide text-black flex items-center gap-2"
    >
      <UIcon name="i-lucide-settings-2" class="w-4 h-4" />
      Modo de Procesamiento
    </label>
    <div class="grid gap-3">
      <label
        v-for="mode in modes"
        :key="mode.id"
        class="relative flex items-start gap-4 p-4 rounded-xl border-2 transition-all cursor-pointer group"
        :class="[
          selectedMode === mode.id && mode.available
            ? 'bg-gray-50 border-black'
            : 'bg-white border-gray-200 hover:bg-gray-50 hover:border-black',
          !mode.available && 'opacity-50 cursor-not-allowed',
        ]"
      >
        <input
          v-model="selectedMode"
          type="radio"
          :value="mode.id"
          :disabled="!mode.available"
          class="sr-only"
        />
        <div
          class="w-10 h-10 rounded-lg flex items-center justify-center shrink-0 transition-colors"
          :class="
            selectedMode === mode.id && mode.available
              ? 'bg-black text-white'
              : 'bg-gray-100 text-gray-400'
          "
        >
          <UIcon :name="mode.icon" class="w-5 h-5" />
        </div>
        <div class="flex-1">
          <div class="flex items-center gap-2 mb-1">
            <span class="font-bold text-sm text-black">
              {{ mode.name }}
            </span>
            <span
              v-if="mode.comingSoon"
              class="px-2 py-0.5 rounded text-[10px] font-black uppercase bg-amber-100 text-amber-700 border border-amber-300"
            >
              Próximamente
            </span>
          </div>
          <p class="text-xs text-gray-500 leading-relaxed">
            {{ mode.description }}
          </p>
        </div>

        <div
          v-if="selectedMode === mode.id && mode.available"
          class="absolute top-4 right-4"
        >
          <UIcon name="i-lucide-check-circle" class="w-5 h-5 text-black" />
        </div>
      </label>
    </div>
  </div>
</template>
