<script setup lang="ts">
const localePath = useLocalePath();
const { user: authUser, logout: authLogout } = useAuth();
const { disconnect } = useCreditNotifications();

const user = computed(() => ({
  fullName: authUser.value?.fullName || "Usuario",
  email: authUser.value?.email || "",
  creditsRemaining: authUser.value?.credits || 0,
}));

async function logout() {
  disconnect();
  await authLogout();
}
</script>

<template>
  <header
    class="sticky top-0 z-30 h-16 bg-white/80 backdrop-blur-md border-b border-gray-200"
  >
    <div class="flex items-center justify-between h-full px-4 lg:px-6">
      <div class="flex items-center gap-4">
        <!-- Page title -->
        <div class="hidden sm:block">
          <h1 class="text-xl font-black uppercase tracking-tighter text-black">
            <slot>Dashboard</slot>
          </h1>
        </div>
      </div>

      <div class="flex items-center gap-4">
        <!-- Credits indicator -->
        <div
          class="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-full bg-amber-50 border border-amber-200 text-amber-700"
        >
          <UIcon name="i-lucide-coins" class="w-4 h-4" />
          <span class="text-xs font-bold uppercase tracking-wide">
            {{ user.creditsRemaining }} créditos
          </span>
        </div>

        <!-- Notifications (Placeholder) -->
        <button
          class="relative w-9 h-9 flex items-center justify-center rounded-full hover:bg-gray-100 transition-colors text-gray-600 hover:text-black"
        >
          <UIcon name="i-lucide-bell" class="w-5 h-5" />
          <span
            class="absolute top-2 right-2.5 w-2 h-2 bg-red-500 rounded-full border border-white"
          />
        </button>

        <!-- Color Mode Toggle -->
        <button
          class="relative w-9 h-9 flex items-center justify-center rounded-full hover:bg-gray-100 transition-colors text-gray-600 hover:text-black"
          @click="
            $colorMode.preference =
              $colorMode.value === 'dark' ? 'light' : 'dark'
          "
        >
          <UIcon
            :name="
              $colorMode.value === 'dark' ? 'i-lucide-moon' : 'i-lucide-sun'
            "
            class="w-5 h-5"
          />
        </button>

        <!-- User menu -->
        <UPopover :popper="{ placement: 'bottom-end' }">
          <button
            class="flex items-center gap-3 pl-1 pr-3 py-1 rounded-full hover:bg-gray-50 transition-colors border border-transparent hover:border-gray-200"
          >
            <div
              class="w-8 h-8 rounded-full bg-black flex items-center justify-center text-sm font-bold text-white shadow-md"
            >
              {{ user.fullName?.charAt(0) || "U" }}
            </div>
            <!-- Desktop User Info -->
            <div class="hidden md:block text-left">
              <p
                class="text-xs font-bold text-gray-700 uppercase tracking-wide"
              >
                {{ user.fullName }}
              </p>
            </div>
            <UIcon
              name="i-lucide-chevron-down"
              class="w-4 h-4 text-gray-500 hidden md:block"
            />
          </button>

          <template #content>
            <div
              class="min-w-56 p-2 bg-white rounded-xl border border-gray-200 shadow-xl"
            >
              <div class="px-3 py-2 border-b border-gray-100 mb-2">
                <p class="text-sm font-bold text-black">
                  {{ user.fullName }}
                </p>
                <p class="text-xs font-medium text-gray-500 font-mono">
                  {{ user.email }}
                </p>
              </div>

              <NuxtLink
                :to="localePath('/app/settings')"
                class="flex items-center gap-3 px-3 py-2 text-sm font-medium text-gray-600 hover:text-black hover:bg-gray-50 transition-colors rounded-lg"
              >
                <UIcon name="i-lucide-user" class="w-4 h-4" />
                Mi Perfil
              </NuxtLink>
              <NuxtLink
                :to="localePath('/app/settings/subscription')"
                class="flex items-center gap-3 px-3 py-2 text-sm font-medium text-gray-600 hover:text-black hover:bg-gray-50 transition-colors rounded-lg"
              >
                <UIcon name="i-lucide-credit-card" class="w-4 h-4" />
                Suscripción
              </NuxtLink>

              <div class="my-2 border-t border-gray-100" />

              <button
                class="w-full flex items-center gap-3 px-3 py-2 text-sm font-bold text-red-600 hover:bg-red-50 transition-colors rounded-lg"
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
</template>
