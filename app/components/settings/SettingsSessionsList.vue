<script setup lang="ts">
const {
  sessions,
  isLoadingSessions,
  isRevokingSession,
  fetchSessions,
  revokeSession,
} = useSettings();

onMounted(() => {
  fetchSessions();
});
</script>

<template>
  <div class="glass-panel p-6 mb-6">
    <h2 class="text-lg font-semibold text-white mb-6 flex items-center gap-2">
      <UIcon
        name="i-lucide-monitor-smartphone"
        class="w-5 h-5 text-indigo-400"
      />
      Sesiones Activas
    </h2>

    <div v-if="isLoadingSessions" class="flex justify-center py-8">
      <UIcon
        name="i-lucide-loader-2"
        class="w-6 h-6 animate-spin text-zinc-400"
      />
    </div>

    <div
      v-else-if="sessions.length === 0"
      class="text-center py-8 text-zinc-500"
    >
      No hay sesiones activas.
    </div>

    <div v-else class="space-y-4">
      <SettingsSessionCard
        v-for="session in sessions"
        :key="session.id"
        :session="session"
        :is-revoking="isRevokingSession === session.id"
        @revoke="revokeSession"
      />
    </div>
  </div>
</template>
