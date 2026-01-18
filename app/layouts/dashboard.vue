<script setup lang="ts">
const { t } = useI18n()
const localePath = useLocalePath()
const route = useRoute()

// Sidebar state
const isSidebarOpen = ref(true)
const isMobileSidebarOpen = ref(false)

// Navigation items
const mainNavItems = computed(() => [
  {
    label: 'Dashboard',
    icon: 'i-lucide-layout-dashboard',
    to: localePath('/app')
  },
  {
    label: 'Estudio',
    icon: 'i-lucide-wand-2',
    to: localePath('/app/studio')
  },
  {
    label: 'Galería',
    icon: 'i-lucide-images',
    to: localePath('/app/gallery')
  }
])

const bottomNavItems = computed(() => [
  {
    label: 'Ayuda',
    icon: 'i-lucide-help-circle',
    to: '#'
  },
  {
    label: 'Ajustes',
    icon: 'i-lucide-settings',
    to: localePath('/app/settings')
  }
])

// Mock user data - TODO: Replace with real auth
const user = ref({
  fullName: 'Usuario Demo',
  email: 'demo@aurapic.com',
  plan: 'FREE',
  creditsRemaining: 7,
  avatar: null
})

function toggleSidebar() {
  isSidebarOpen.value = !isSidebarOpen.value
}

function logout() {
  // TODO: Implement logout
  navigateTo(localePath('/auth/login'))
}
</script>

<template>
  <div class="min-h-screen bg-[var(--bg-app)] text-[var(--text-primary)] transition-colors duration-300">
    <!-- Mobile sidebar backdrop -->
    <Transition name="fade">
      <div
        v-if="isMobileSidebarOpen"
        class="fixed inset-0 z-40 lg:hidden backdrop-blur-sm bg-black/50"
        @click="isMobileSidebarOpen = false"
      />
    </Transition>

    <!-- Sidebar -->
    <aside
      class="fixed top-0 left-0 z-50 h-full transition-all duration-300 flex flex-col border-r border-[var(--border-subtle)] bg-[var(--bg-panel)]"
      :class="[
        isSidebarOpen ? 'w-64' : 'w-20',
        isMobileSidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
      ]"
    >
      <!-- Logo -->
      <div class="flex items-center justify-between h-16 px-4 border-b border-[var(--border-subtle)]">
        <NuxtLink :to="localePath('/')" class="flex items-center gap-3 overflow-hidden group">
          <div class="w-8 h-8 shrink-0 rounded-lg bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center shadow-lg shadow-indigo-500/20 group-hover:scale-110 transition-transform">
            <UIcon name="i-lucide-sparkles" class="w-4 h-4 text-white" />
          </div>
          <span v-if="isSidebarOpen" class="font-bold text-lg tracking-tight whitespace-nowrap transition-opacity duration-300">
            <span class="text-[var(--text-primary)]">Aura</span><span class="text-gradient">Pic</span>
          </span>
        </NuxtLink>
        <button
          v-if="isSidebarOpen"
          class="hidden lg:flex p-1.5 rounded-lg hover:bg-[var(--bg-app)] text-[var(--text-tertiary)] hover:text-[var(--text-primary)] transition-colors"
          @click="toggleSidebar"
        >
          <UIcon name="i-lucide-panel-left-close" class="w-4 h-4" />
        </button>
      </div>

      <!-- Main navigation -->
      <nav class="flex-1 p-3 space-y-1 overflow-y-auto custom-scrollbar">
        <NuxtLink
          v-for="item in mainNavItems"
          :key="item.to"
          :to="item.to"
          class="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all group"
          :class="[
            route.path === item.to
              ? 'bg-[var(--color-accent-glow)] text-[var(--color-accent)]'
              : 'text-[var(--text-secondary)] hover:bg-[var(--bg-app)] hover:text-[var(--text-primary)]'
          ]"
        >
          <UIcon 
            :name="item.icon" 
            class="w-5 h-5 shrink-0 transition-colors" 
            :class="route.path === item.to ? 'text-[var(--color-accent)]' : 'text-[var(--text-tertiary)] group-hover:text-[var(--text-primary)]'"
          />
          <span v-if="isSidebarOpen" class="fade-in">{{ item.label }}</span>
        </NuxtLink>
      </nav>

      <!-- Upgrade CTA -->
      <div v-if="isSidebarOpen && user.plan === 'FREE'" class="mx-3 mb-3">
        <div class="rounded-xl p-4 border border-[var(--color-accent-subtle)] relative overflow-hidden group">
          <div class="absolute inset-0 bg-[var(--color-accent-glow)] opacity-50 group-hover:opacity-100 transition-opacity" />
          
          <div class="relative z-10 flex items-center gap-3 mb-3">
            <div class="w-8 h-8 bg-gradient-to-br from-indigo-500 to-violet-600 rounded-lg flex items-center justify-center shadow-lg shadow-indigo-500/20">
              <UIcon name="i-lucide-crown" class="w-4 h-4 text-white" />
            </div>
            <div>
              <p class="text-xs font-semibold text-[var(--text-primary)]">Actualiza a Pro</p>
              <p class="text-[10px] text-[var(--text-tertiary)]">Desbloquea todo</p>
            </div>
          </div>
          <NuxtLink :to="localePath('/pricing')" class="block relative z-10">
            <button class="w-full py-1.5 px-3 rounded-lg bg-[var(--bg-panel)] hover:brightness-95 border border-[var(--border-subtle)] text-xs font-medium text-[var(--color-accent)] transition-all shadow-sm">
              Ver Planes
            </button>
          </NuxtLink>
        </div>
      </div>

      <!-- Bottom navigation -->
      <div class="p-3 space-y-1 border-t border-[var(--border-subtle)]">
        <NuxtLink
          v-for="item in bottomNavItems"
          :key="item.to"
          :to="item.to"
          class="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-[var(--text-secondary)] hover:bg-[var(--bg-app)] hover:text-[var(--text-primary)] transition-colors group"
        >
          <UIcon :name="item.icon" class="w-5 h-5 shrink-0 text-[var(--text-tertiary)] group-hover:text-[var(--text-primary)] transition-colors" />
          <span v-if="isSidebarOpen">{{ item.label }}</span>
        </NuxtLink>

        <!-- Logout -->
        <button
          class="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-[var(--text-secondary)] hover:bg-red-500/10 hover:text-red-500 transition-colors group"
          @click="logout"
        >
          <UIcon name="i-lucide-log-out" class="w-5 h-5 shrink-0 text-[var(--text-tertiary)] group-hover:text-red-500 transition-colors" />
          <span v-if="isSidebarOpen">Cerrar Sesión</span>
        </button>
      </div>
    </aside>

    <!-- Main content area -->
    <div
      class="transition-all duration-300 min-h-screen flex flex-col"
      :class="isSidebarOpen ? 'lg:pl-64' : 'lg:pl-20'"
    >
      <!-- Top header -->
      <header class="sticky top-0 z-30 h-16 backdrop-blur-xl border-b border-[var(--border-subtle)] bg-[var(--bg-panel-transparent)]">
        <div class="flex items-center justify-between h-full px-4 lg:px-6">
          <div class="flex items-center gap-4">
            <!-- Mobile menu button -->
            <button
              class="lg:hidden p-2 text-[var(--text-tertiary)] hover:text-[var(--text-primary)]"
              @click="isMobileSidebarOpen = true"
            >
              <UIcon name="i-lucide-menu" class="w-5 h-5" />
            </button>

            <!-- Desktop sidebar toggle (when collapsed) -->
            <button
              v-if="!isSidebarOpen"
              class="hidden lg:flex p-2 text-[var(--text-tertiary)] hover:text-[var(--text-primary)] transition-colors"
              @click="toggleSidebar"
            >
              <UIcon name="i-lucide-panel-left-open" class="w-5 h-5" />
            </button>

            <!-- Breadcrumb / Page title -->
            <div class="hidden sm:block">
              <h1 class="text-sm font-medium text-[var(--text-base)]">
                <span class="text-[var(--text-primary)]"><slot name="title">Dashboard</slot></span>
              </h1>
            </div>
          </div>

          <div class="flex items-center gap-4">
            <!-- Credits indicator -->
            <div class="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-full border border-amber-500/20 bg-amber-500/5">
              <UIcon name="i-lucide-coins" class="w-3.5 h-3.5 text-amber-500" />
              <span class="text-xs font-medium text-amber-500">
                {{ user.creditsRemaining }} créditos
              </span>
            </div>

            <!-- Notifications (Placeholder) -->
            <button class="relative p-2 text-[var(--text-tertiary)] hover:text-[var(--text-primary)] transition-colors">
              <UIcon name="i-lucide-bell" class="w-5 h-5" />
              <span class="absolute top-2 right-2 w-2 h-2 rounded-full bg-red-500 border border-[var(--bg-panel)]" />
            </button>
            
            <!-- Color Mode Toggle -->
             <UColorModeButton />

            <!-- User menu -->
            <UPopover>
              <button class="flex items-center gap-3 pl-1 pr-2 py-1 rounded-full hover:bg-[var(--bg-app)] transition-colors border border-transparent hover:border-[var(--border-subtle)]">
                <div class="w-8 h-8 rounded-full bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center text-sm font-medium text-white shadow-lg shadow-indigo-500/20">
                  {{ user.fullName?.charAt(0) || 'U' }}
                </div>
                <div class="hidden md:block text-left">
                  <p class="text-xs font-medium text-[var(--text-primary)]">{{ user.fullName }}</p>
                  <p class="text-[10px] text-[var(--text-tertiary)] truncate max-w-[100px]">{{ user.email }}</p>
                </div>
                <UIcon name="i-lucide-chevron-down" class="w-4 h-4 text-[var(--text-tertiary)] hidden md:block" />
              </button>
              
              <template #content>
                 <div class="min-w-48 p-1 rounded-xl border border-[var(--border-subtle)] shadow-xl bg-[var(--bg-panel)]">
                  <div class="px-3 py-2 border-b border-[var(--border-subtle)] mb-1">
                    <p class="text-sm font-medium text-[var(--text-primary)]">{{ user.fullName }}</p>
                    <p class="text-xs text-[var(--text-tertiary)]">{{ user.email }}</p>
                  </div>
                  
                  <NuxtLink :to="localePath('/app/settings')" class="flex items-center gap-2 px-3 py-2 text-sm text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-app)] rounded-lg transition-colors">
                    <UIcon name="i-lucide-user" class="w-4 h-4" />
                    Mi Perfil
                  </NuxtLink>
                  <NuxtLink :to="localePath('/app/settings/subscription')" class="flex items-center gap-2 px-3 py-2 text-sm text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-app)] rounded-lg transition-colors">
                    <UIcon name="i-lucide-credit-card" class="w-4 h-4" />
                    Suscripción
                  </NuxtLink>
                  
                  <div class="my-1 border-t border-[var(--border-subtle)]"></div>
                  
                  <button @click="logout" class="w-full flex items-center gap-2 px-3 py-2 text-sm text-red-500 hover:bg-red-500/10 rounded-lg transition-colors">
                    <UIcon name="i-lucide-log-out" class="w-4 h-4" />
                    Cerrar Sesión
                  </button>
                </div>
              </template>
            </UPopover>
          </div>
        </div>
      </header>

      <!-- Page content -->
      <main class="flex-1 p-4 lg:p-6 overflow-x-hidden">
        <slot />
      </main>
    </div>
  </div>
</template>

<style scoped>
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.2s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}

/* Custom Scrollbar for Sidebar */
.custom-scrollbar::-webkit-scrollbar {
  width: 4px;
}
.custom-scrollbar::-webkit-scrollbar-track {
  background: transparent;
}
.custom-scrollbar::-webkit-scrollbar-thumb {
  background: var(--border-subtle);
  border-radius: 4px;
}
.custom-scrollbar::-webkit-scrollbar-thumb:hover {
  background: var(--text-tertiary);
}
</style>
