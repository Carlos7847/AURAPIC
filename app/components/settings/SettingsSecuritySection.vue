<script setup lang="ts">
interface Emits {
  (e: "change-password"): void;
}

defineEmits<Emits>();
</script>

<template>
  <div class="glass-panel p-6 mb-6">
    <h2 class="text-lg font-semibold text-white mb-6 flex items-center gap-2">
      <UIcon name="i-lucide-shield-check" class="w-5 h-5 text-indigo-400" />
      Seguridad
    </h2>

    <div class="flex items-center justify-between py-4 border-b border-white/5">
      <div>
        <p class="font-medium text-white">Contraseña</p>
        <p class="text-sm text-zinc-500">Última actualización hace 30 días</p>
      </div>
      <button
        class="px-4 py-2 rounded-lg border border-white/10 text-zinc-300 hover:text-white hover:bg-white/5 transition-colors text-sm font-medium"
        @click="$emit('change-password')"
      >
        Cambiar
      </button>
    </div>

    <div class="flex items-center justify-between py-4">
      <div>
        <p class="font-medium text-white">Autenticación de dos factores</p>
        <p class="text-sm text-zinc-500">Añade una capa extra de seguridad</p>
      </div>
      <span
        class="px-2 py-1 rounded bg-zinc-800 text-zinc-400 text-xs font-medium border border-white/5"
        >Próximamente</span
      >
    </div>
  </div>
</template>
