<script setup lang="ts">
const localePath = useLocalePath();
const { logout: authLogout } = useAuth();
const { disconnect } = useCreditNotifications();

async function logout() {
  disconnect();
  await authLogout();
}
</script>

<template>
  <aside
    class="w-64 flex-shrink-0 flex flex-col justify-between border-r border-gray-200 bg-white h-screen sticky top-0 overflow-y-auto"
  >
    <!-- Top Section -->
    <div>
      <!-- Logo Area -->
      <div class="p-6 flex items-center gap-3">
        <div class="w-8 h-8 bg-black flex items-center justify-center">
          <div class="w-2 h-2 bg-white" />
        </div>
        <div class="leading-tight">
          <h1 class="font-black text-lg tracking-tight">AURAPIC</h1>
        </div>
      </div>

      <!-- Navigation -->
      <nav class="px-4 space-y-1 mt-4">
        <NuxtLink
          :to="localePath('/app')"
          active-class="active"
          class="sidebar-link flex items-center gap-3 px-4 py-3 rounded-md text-gray-600 hover:bg-gray-50 hover:text-black transition-colors"
          exact
        >
          <span class="material-symbols-outlined text-lg w-6 text-center"
            >dashboard</span
          >
          <span>Dashboard</span>
        </NuxtLink>
        <NuxtLink
          :to="localePath('/app/studio')"
          active-class="active"
          class="sidebar-link flex items-center gap-3 px-4 py-3 rounded-md text-gray-600 hover:bg-gray-50 hover:text-black transition-colors"
        >
          <span class="material-symbols-outlined text-lg w-6 text-center"
            >auto_fix_high</span
          >
          <span>Estudio</span>
        </NuxtLink>
        <NuxtLink
          :to="localePath('/app/gallery')"
          active-class="active"
          class="sidebar-link flex items-center gap-3 px-4 py-3 rounded-md text-gray-600 hover:bg-gray-50 hover:text-black transition-colors"
        >
          <span class="material-symbols-outlined text-lg w-6 text-center"
            >collections</span
          >
          <span>Galeria</span>
        </NuxtLink>
        <NuxtLink
          :to="localePath('/app/jobs')"
          active-class="active"
          class="sidebar-link flex items-center gap-3 px-4 py-3 rounded-md text-gray-600 hover:bg-gray-50 hover:text-black transition-colors"
        >
          <span class="material-symbols-outlined text-lg w-6 text-center"
            >history</span
          >
          <span>Historial</span>
        </NuxtLink>
      </nav>
    </div>

    <!-- Bottom Section -->
    <div class="px-4 pb-6 space-y-6">
      <!-- Upgrade Card -->
      <div class="bg-gray-100 p-4 rounded-xl">
        <div class="flex items-center gap-3 mb-2">
          <div
            class="w-8 h-8 rounded bg-[#1e1e90] flex items-center justify-center text-white"
          ></div>
          <div>
            <p class="font-bold text-sm">Actualiza a Pro</p>
            <p class="text-xs text-gray-500">Destloquea todo</p>
          </div>
        </div>
        <NuxtLink :to="localePath('/app/pricing')">
          <button
            class="w-full bg-[#1e1e90] text-white text-sm font-semibold py-2 rounded-lg hover:bg-blue-900 transition-colors"
          >
            Ver Planes
          </button>
        </NuxtLink>
      </div>

      <!-- Footer Links -->
      <nav class="space-y-3 pt-2">
        <a
          class="flex items-center gap-3 px-2 text-gray-600 hover:text-black text-sm font-medium"
          href="#"
        >
          <span class="material-symbols-outlined w-5 text-center">help</span>
          <span>Ayuda</span>
        </a>
        <NuxtLink
          :to="localePath('/app/settings')"
          class="flex items-center gap-3 px-2 text-gray-600 hover:text-black text-sm font-medium"
        >
          <span class="material-symbols-outlined w-5 text-center"
            >settings</span
          >
          <span>Ajustes</span>
        </NuxtLink>
        <button
          class="flex items-center gap-3 px-2 text-gray-600 hover:text-black text-sm font-medium w-full text-left"
          @click="logout"
        >
          <span class="material-symbols-outlined w-5 text-center">logout</span>
          <span>Cerrar Sesión</span>
        </button>
      </nav>
    </div>
  </aside>
</template>

<style scoped>
.sidebar-link.active {
  background-color: #f3f4f6;
  font-weight: 700;
}
</style>
