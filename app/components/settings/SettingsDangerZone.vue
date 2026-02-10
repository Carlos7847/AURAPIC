<template>
  <div class="rounded-xl border border-red-500/20 bg-red-500/5 p-6">
    <h2 class="text-lg font-semibold text-red-400 mb-6 flex items-center gap-2">
      <UIcon name="i-lucide-alert-triangle" class="w-5 h-5" />
      Zona de Peligro
    </h2>

    <div class="flex items-center justify-between">
      <div>
        <p class="font-medium text-white">Eliminar cuenta</p>
        <p class="text-sm text-zinc-500">
          Esta acción es irreversible y perderás todos tus datos.
        </p>
      </div>
      <button
        class="px-4 py-2 rounded-lg border border-red-500/20 text-red-400 hover:bg-red-500/10 transition-colors text-sm font-medium"
      >
        Eliminar Cuenta
      </button>
    </div>
  </div>
</template>
