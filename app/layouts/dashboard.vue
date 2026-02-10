<script setup lang="ts">
const localePath = useLocalePath();
const { user: authUser, logout: authLogout, fetchUserProfile } = useAuth();
const { connect, disconnect, creditsUpdated } = useCreditNotifications();

// Map auth user to dashboard display format
const user = computed(() => ({
  fullName: authUser.value?.fullName || "Usuario",
  email: authUser.value?.email || "",
  creditsRemaining: authUser.value?.credits || 0,
  avatar: null,
}));

async function logout() {
  disconnect();
  await authLogout();
}

// Real-time credit updates
onMounted(async () => {
  // Fetch initial user profile to ensure credits are loaded
  try {
    await fetchUserProfile();
  } catch (err) {
    console.error("[Dashboard Layout] Failed to fetch user profile:", err);
    // Don't block UI - user might need to re-login
  }

  // Connect WebSocket for real-time updates
  connect();
});

onUnmounted(() => {
  disconnect();
});

watch(creditsUpdated, async (newValue) => {
  if (newValue) {
    await fetchUserProfile();
    // Optional: Show toast notification could be added here
  }
});
</script>

<template>
  <div class="flex min-h-screen">
    <!-- Sidebar -->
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
            class="sidebar-link active flex items-center gap-3 px-4 py-3 rounded-md text-black transition-colors"
          >
            <span class="material-symbols-outlined text-lg w-6 text-center"
              >dashboard</span
            >
            <span>Dashboard</span>
          </NuxtLink>
          <NuxtLink
            :to="localePath('/app/studio')"
            class="sidebar-link flex items-center gap-3 px-4 py-3 rounded-md text-gray-600 hover:bg-gray-50 hover:text-black transition-colors"
          >
            <span class="material-symbols-outlined text-lg w-6 text-center"
              >auto_fix_high</span
            >
            <span>Estudio</span>
          </NuxtLink>
          <NuxtLink
            :to="localePath('/app/gallery')"
            class="sidebar-link flex items-center gap-3 px-4 py-3 rounded-md text-gray-600 hover:bg-gray-50 hover:text-black transition-colors"
          >
            <span class="material-symbols-outlined text-lg w-6 text-center"
              >collections</span
            >
            <span>Galeria</span>
          </NuxtLink>
          <NuxtLink
            :to="localePath('/app/jobs')"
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
          <NuxtLink :to="localePath('/pricing')">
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
          <a
            class="flex items-center gap-3 px-2 text-gray-600 hover:text-black text-sm font-medium"
            href="#"
          >
            <span class="material-symbols-outlined w-5 text-center"
              >logout</span
            >
            <span>Cerrar Sesión</span>
          </a>
        </nav>
      </div>
    </aside>

    <!-- Main Content Area -->
    <main class="flex-1 flex flex-col bg-white min-w-0">
      <!-- Top header -->
      <header
        class="sticky top-0 z-30 h-16 backdrop-blur-xl border-b border-[var(--border-subtle)] bg-[var(--bg-panel-transparent)]"
      >
        <div class="flex items-center justify-between h-full px-4 lg:px-6">
          <div class="flex items-center gap-4">
            <!-- Breadcrumb / Page title -->
            <div class="hidden sm:block">
              <h1 class="text-sm font-medium text-[var(--text-base)]">
                <span class="text-[var(--text-primary)]"
                  ><slot name="title">Dashboard</slot></span
                >
              </h1>
            </div>
          </div>

          <div class="flex items-center gap-4">
            <!-- Credits indicator -->
            <div
              class="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-full border border-amber-500/20 bg-amber-500/5"
            >
              <UIcon name="i-lucide-coins" class="w-3.5 h-3.5 text-amber-500" />
              <span class="text-xs font-medium text-amber-500">
                {{ user.creditsRemaining }} créditos
              </span>
            </div>

            <!-- Notifications (Placeholder) -->
            <button
              class="relative p-2 text-[var(--text-tertiary)] hover:text-[var(--text-primary)] transition-colors"
            >
              <UIcon name="i-lucide-bell" class="w-5 h-5" />
              <span
                class="absolute top-2 right-2 w-2 h-2 rounded-full bg-red-500 border border-[var(--bg-panel)]"
              />
            </button>

            <!-- Color Mode Toggle -->
            <UColorModeButton />

            <!-- User menu -->
            <UPopover>
              <button
                class="flex items-center gap-3 pl-1 pr-2 py-1 rounded-full hover:bg-[var(--bg-app)] transition-colors border border-transparent hover:border-[var(--border-subtle)]"
              >
                <div
                  class="w-8 h-8 rounded-full bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center text-sm font-medium text-white shadow-lg shadow-indigo-500/20"
                >
                  {{ user.fullName?.charAt(0) || "U" }}
                </div>
                <div class="hidden md:block text-left">
                  <p class="text-xs font-medium text-[var(--text-primary)]">
                    {{ user.fullName }}
                  </p>
                  <p
                    class="text-[10px] text-[var(--text-tertiary)] truncate max-w-[100px]"
                  >
                    {{ user.email }}
                  </p>
                </div>
                <UIcon
                  name="i-lucide-chevron-down"
                  class="w-4 h-4 text-[var(--text-tertiary)] hidden md:block"
                />
              </button>

              <template #content>
                <div
                  class="min-w-48 p-1 rounded-xl border border-[var(--border-subtle)] shadow-xl bg-[var(--bg-panel)]"
                >
                  <div
                    class="px-3 py-2 border-b border-[var(--border-subtle)] mb-1"
                  >
                    <p class="text-sm font-medium text-[var(--text-primary)]">
                      {{ user.fullName }}
                    </p>
                    <p class="text-xs text-[var(--text-tertiary)]">
                      {{ user.email }}
                    </p>
                  </div>

                  <NuxtLink
                    :to="localePath('/app/settings')"
                    class="flex items-center gap-2 px-3 py-2 text-sm text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-app)] rounded-lg transition-colors"
                  >
                    <UIcon name="i-lucide-user" class="w-4 h-4" />
                    Mi Perfil
                  </NuxtLink>
                  <NuxtLink
                    :to="localePath('/app/settings/subscription')"
                    class="flex items-center gap-2 px-3 py-2 text-sm text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-app)] rounded-lg transition-colors"
                  >
                    <UIcon name="i-lucide-credit-card" class="w-4 h-4" />
                    Suscripción
                  </NuxtLink>

                  <div class="my-1 border-t border-[var(--border-subtle)]" />

                  <button
                    class="w-full flex items-center gap-2 px-3 py-2 text-sm text-red-500 hover:bg-red-500/10 rounded-lg transition-colors"
                    @click="logout"
                  >
                    <UIcon name="i-lucide-log-out" class="w-4 h-4" />
                    Cerrar Sesión
                  </button>
                </div>
              </template>
            </UPopover>
          </div>
        </div>
      </header>

      <!-- Content Body -->
      <div class="p-8 space-y-8">
        <slot />
      </div>
    </main>
  </div>
</template>

<style scoped>
.sidebar-link.active {
  background-color: #f3f4f6;
  font-weight: 700;
}
</style>
