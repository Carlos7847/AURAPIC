<script setup lang="ts">
interface Props {
  title?: string;
  description?: string;
}

interface Emits {
  (e: "login" | "register" | "close"): void;
}

withDefaults(defineProps<Props>(), {
  title: "Inicia Sesión",
  description:
    "Necesitas una cuenta para comprar créditos y procesar tus imágenes.",
});

defineEmits<Emits>();

const isOpen = defineModel<boolean>("open", { required: true });
</script>

<template>
  <Teleport to="body">
    <div
      v-if="isOpen"
      class="fixed inset-0 z-[100] flex items-center justify-center p-6"
    >
      <!-- Backdrop -->
      <div
        class="absolute inset-0 bg-black/80 backdrop-blur-sm"
        @click="isOpen = false"
      />

      <!-- Modal -->
      <div
        class="relative bg-white p-12 max-w-md w-full border-4 border-black shadow-[12px_12px_0px_0px_rgba(0,0,0,1)] animate-in zoom-in-95 duration-200"
      >
        <button
          class="absolute top-4 right-4 p-2 hover:bg-gray-100 transition-colors border border-transparent hover:border-black"
          @click="isOpen = false"
        >
          <UiIcon name="i-lucide-x" size="md" />
        </button>

        <div class="text-center">
          <!-- Logo -->
          <div class="flex items-center justify-center gap-3 mb-8">
            <div class="w-10 h-10 bg-black flex items-center justify-center">
              <div class="w-2 h-2 bg-white" />
            </div>
            <span
              class="text-2xl font-black tracking-widest uppercase font-mono"
            >
              AuraPic
            </span>
          </div>

          <h3 class="text-2xl font-black uppercase tracking-tight mb-4">
            {{ title }}
          </h3>
          <p class="text-gray-600 mb-8 font-medium">
            {{ description }}
          </p>

          <div class="space-y-4">
            <button
              class="w-full py-4 bg-black text-white font-bold tracking-widest uppercase text-xs hover:bg-gray-800 transition-colors shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] border border-black"
              @click="$emit('login')"
            >
              Iniciar Sesión
            </button>
            <button
              class="w-full py-4 border border-black text-black font-bold tracking-widest uppercase text-xs hover:bg-black hover:text-white transition-colors"
              @click="$emit('register')"
            >
              Crear Cuenta
            </button>
          </div>
        </div>
      </div>
    </div>
  </Teleport>
</template>
