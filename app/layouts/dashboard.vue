<script setup lang="ts">
const localePath = useLocalePath()
</script>

<template>
  <div class="flex min-h-screen">
    <!-- Sidebar -->
    <aside class="w-64 flex-shrink-0 flex flex-col justify-between border-r border-gray-200 bg-white h-screen sticky top-0 overflow-y-auto">
      <!-- Top Section -->
      <div>
        <!-- Logo Area -->
        <div class="p-6 flex items-center gap-3">
          <div class="w-8 h-8 bg-black flex items-center justify-center">
            <div class="w-2 h-2 bg-white"></div>
          </div>
          <div class="leading-tight">
            <h1 class="font-black text-lg tracking-tight">AURAPIC</h1>
            <!-- <p class="text-[10px] text-gray-500 font-bold tracking-widest uppercase">Industrial<br/>Photography</p> -->
          </div>
        </div>
        
        <!-- Navigation -->
        <nav class="px-4 space-y-1 mt-4">
          <NuxtLink :to="localePath('/app')" class="sidebar-link active flex items-center gap-3 px-4 py-3 rounded-md text-black transition-colors">
            <span class="material-symbols-outlined text-lg w-6 text-center">dashboard</span>
            <span>Dashboard</span>
          </NuxtLink>
          <NuxtLink :to="localePath('/app/studio')" class="sidebar-link flex items-center gap-3 px-4 py-3 rounded-md text-gray-600 hover:bg-gray-50 hover:text-black transition-colors">
            <span class="material-symbols-outlined text-lg w-6 text-center">auto_fix_high</span>
            <span>Estudio</span>
          </NuxtLink>
          <NuxtLink :to="localePath('/app/gallery')" class="sidebar-link flex items-center gap-3 px-4 py-3 rounded-md text-gray-600 hover:bg-gray-50 hover:text-black transition-colors">
            <span class="material-symbols-outlined text-lg w-6 text-center">collections</span>
            <span>Galeria</span>
          </NuxtLink>
        </nav>
      </div>

      <!-- Bottom Section -->
      <div class="px-4 pb-6 space-y-6">
        <!-- Upgrade Card -->
        <div class="bg-gray-100 p-4 rounded-xl">
          <div class="flex items-center gap-3 mb-2">
            <div class="w-8 h-8 rounded bg-[#1e1e90] flex items-center justify-center text-white">
              <span class="material-symbols-outlined text-sm" style="font-variation-settings: 'FILL' 1">star</span>
            </div>
            <div>
              <p class="font-bold text-sm">Actualiza a Pro</p>
              <p class="text-xs text-gray-500">Destloquea todo</p>
            </div>
          </div>
          <NuxtLink :to="localePath('/pricing')">
            <button class="w-full bg-[#1e1e90] text-white text-sm font-semibold py-2 rounded-lg hover:bg-blue-900 transition-colors">
              Ver Planes
            </button>
          </NuxtLink>
        </div>

        <!-- Footer Links -->
        <nav class="space-y-3 pt-2">
          <a class="flex items-center gap-3 px-2 text-gray-600 hover:text-black text-sm font-medium" href="#">
            <span class="material-symbols-outlined w-5 text-center">help</span>
            <span>Ayuda</span>
          </a>
          <NuxtLink :to="localePath('/app/settings')" class="flex items-center gap-3 px-2 text-gray-600 hover:text-black text-sm font-medium">
            <span class="material-symbols-outlined w-5 text-center">settings</span>
            <span>Ajustes</span>
          </NuxtLink>
          <a class="flex items-center gap-3 px-2 text-gray-600 hover:text-black text-sm font-medium" href="#">
            <span class="material-symbols-outlined w-5 text-center">logout</span>
            <span>Cerrar Sesión</span>
          </a>
        </nav>
      </div>
    </aside>

    <!-- Main Content Area -->
    <main class="flex-1 flex flex-col bg-white min-w-0">
      <!-- Header -->
      <header class="h-20 border-b border-gray-200 flex items-center justify-between px-8 bg-gray-50 sticky top-0 z-10">
        <!-- Left: Page Title -->
        <h2 class="text-base font-medium text-gray-600">Dashboard</h2>
        
        <!-- Right: User Controls -->
        <div class="flex items-center gap-3">
          <!-- Credits Badge -->
          <div class="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-amber-50 border border-amber-200">
            <span class="material-symbols-outlined text-amber-500 text-lg" style="font-variation-settings: 'FILL' 1">
              toll
            </span>
            <span class="text-sm font-semibold text-gray-900">7 créditos</span>
          </div>
          
          <!-- Notifications Bell with Badge -->
          <div class="relative">
            <button class="w-9 h-9 rounded-full bg-white hover:bg-gray-100 flex items-center justify-center transition-colors border border-gray-200">
              <span class="material-symbols-outlined text-gray-600 text-lg">
                notifications
              </span>
            </button>
            <span class="absolute -top-1 -right-1 w-4 h-4 bg-red-500 text-white text-[9px] font-bold rounded-full flex items-center justify-center">
              3
            </span>
          </div>
          
          <!-- Settings Icon -->
          <button class="w-9 h-9 rounded-full bg-white hover:bg-gray-100 flex items-center justify-center transition-colors border border-gray-200">
            <span class="material-symbols-outlined text-gray-600 text-lg">
              settings
            </span>
          </button>
          
          <!-- User Avatar + Info -->
          <div class="flex items-center gap-2.5 pl-3 border-l border-gray-300">
            <div class="w-9 h-9 rounded-full bg-purple-500 flex items-center justify-center text-white font-bold text-sm">
              U
            </div>
            <div class="text-sm leading-tight">
              <div class="font-semibold text-gray-900">Usuario Demo</div>
              <div class="text-xs text-gray-500">usuario@example.com</div>
            </div>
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
