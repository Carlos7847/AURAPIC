<script setup lang="ts">
/**
 * Component for file upload with drag & drop support
 */
interface Props {
  accept?: string;
  maxSizeMsg?: string;
}

interface Emits {
  (e: "select", file: File): void;
}

withDefaults(defineProps<Props>(), {
  accept: "image/*",
  maxSizeMsg: "Máximo 10MB por archivo.",
});

const emit = defineEmits<Emits>();
const isDragging = ref(false);

function handleFileSelect(event: Event) {
  const input = event.target as HTMLInputElement;
  if (input.files && input.files[0]) {
    emit("select", input.files[0]);
    // Reset value to allow selecting same file again
    input.value = "";
  }
}

function handleDrop(event: DragEvent) {
  isDragging.value = false;
  const files = event.dataTransfer?.files;
  if (files && files[0]) {
    emit("select", files[0]);
  }
}
</script>

<template>
  <div
    class="glass-panel rounded-2xl border-2 border-dashed p-12 text-center transition-all group cursor-pointer"
    :class="
      isDragging
        ? 'border-indigo-500/50 bg-indigo-500/5'
        : 'border-white/10 hover:border-white/20 hover:bg-white/[0.02]'
    "
    @dragover.prevent="isDragging = true"
    @dragleave.prevent="isDragging = false"
    @drop.prevent="handleDrop"
  >
    <div
      class="w-16 h-16 mx-auto mb-6 bg-indigo-500/10 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300"
    >
      <UIcon name="i-lucide-upload-cloud" class="w-8 h-8 text-indigo-400" />
    </div>
    <h3 class="text-xl font-semibold text-white mb-2">
      Arrastra tu imagen aquí
    </h3>
    <p class="text-zinc-400 mb-8 max-w-sm mx-auto">
      Soporta JPG, PNG y WebP de alta calidad.
      <br />{{ maxSizeMsg }}
    </p>

    <input
      id="file-upload"
      type="file"
      :accept="accept"
      class="hidden"
      @change="handleFileSelect"
    />
    <label for="file-upload">
      <span class="btn-primary cursor-pointer px-8 py-3 rounded-xl inline-flex">
        Seleccionar Imagen
      </span>
    </label>
  </div>
</template>
