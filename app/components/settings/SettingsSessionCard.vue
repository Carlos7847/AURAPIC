<script setup lang="ts">
import type { SessionInfo } from "~/composables/useSettings";
import { formatRelativeTime } from "~/utils/formatRelativeTime";

interface Props {
  session: SessionInfo;
  isRevoking: boolean;
}

interface Emits {
  (e: "revoke", sessionId: string): void;
}

defineProps<Props>();
defineEmits<Emits>();
</script>

<template>
  <div
    class="flex items-center justify-between py-4 border-b border-white/5 last:border-0"
  >
    <div class="flex items-center gap-4">
      <div class="p-2 rounded-lg bg-indigo-500/10">
        <UIcon name="i-lucide-monitor" class="w-5 h-5 text-indigo-400" />
      </div>
      <div>
        <p class="font-medium text-white flex items-center gap-2">
          {{ session.deviceInfo || "Dispositivo desconocido" }}
          <span
            v-if="session.isCurrent"
            class="px-2 py-0.5 rounded bg-green-500/20 text-green-400 text-xs"
          >
            Esta sesión
          </span>
        </p>
        <p class="text-sm text-zinc-500">
          {{ session.ipAddress || "IP desconocida" }} •
          {{ formatRelativeTime(session.lastActiveAt) }}
        </p>
      </div>
    </div>
    <button
      v-if="!session.isCurrent"
      class="px-3 py-1.5 rounded-lg text-red-400 hover:bg-red-500/10 transition-colors text-sm font-medium"
      :disabled="isRevoking"
      @click="$emit('revoke', session.id)"
    >
      <UIcon
        v-if="isRevoking"
        name="i-lucide-loader-2"
        class="w-4 h-4 animate-spin"
      />
      <span v-else>Cerrar</span>
    </button>
  </div>
</template>
