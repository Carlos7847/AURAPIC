<script setup lang="ts">
definePageMeta({
  layout: 'dashboard'
})

useSeoMeta({
  title: 'Dashboard',
  robots: 'noindex'
})

// Mock data - TODO: Replace with real API calls
const stats = ref([
  {
    label: 'Créditos Restantes',
    value: '7',
    icon: 'i-lucide-coins',
    color: '#fbbf24', // amber-400
    bg: 'rgba(251, 191, 36, 0.1)',
    trend: null
  },
  {
    label: 'Imágenes Procesadas',
    value: '23',
    icon: 'i-lucide-image',
    color: '#60a5fa', // blue-400
    bg: 'rgba(96, 165, 250, 0.1)',
    trend: { value: '+5', direction: 'up', label: 'esta semana' }
  },
  {
    label: 'En Cola',
    value: '0',
    icon: 'i-lucide-clock',
    color: '#94a3b8', // slate-400
    bg: 'rgba(148, 163, 184, 0.1)',
    trend: null
  },
  {
    label: 'Completadas',
    value: '23',
    icon: 'i-lucide-check-circle',
    color: '#34d399', // emerald-400
    bg: 'rgba(52, 211, 153, 0.1)',
    trend: { value: '100%', direction: 'up', label: 'éxito' }
  }
])

const recentJobs = ref([
  {
    id: '1',
    thumbnail: null,
    name: 'producto-001.jpg',
    mode: 'E-commerce Pro',
    status: 'completed',
    createdAt: new Date(Date.now() - 1000 * 60 * 30) // 30 min ago
  },
  {
    id: '2',
    thumbnail: null,
    name: 'foto-tienda.png',
    mode: 'E-commerce Pro',
    status: 'completed',
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 2) // 2 hours ago
  },
  {
    id: '3',
    thumbnail: null,
    name: 'accesorio-nuevo.jpg',
    mode: 'E-commerce Pro',
    status: 'completed',
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24) // 1 day ago
  }
])

const localePath = useLocalePath()

function formatRelativeTime(date: Date) {
  const now = new Date()
  const diffMs = now.getTime() - date.getTime()
  const diffMins = Math.floor(diffMs / (1000 * 60))
  const diffHours = Math.floor(diffMs / (1000 * 60 * 60))
  const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24))

  if (diffMins < 60) return `Hace ${diffMins} min`
  if (diffHours < 24) return `Hace ${diffHours} h`
  return `Hace ${diffDays} día${diffDays > 1 ? 's' : ''}`
}

function getStatusColor(status: string) {
  switch (status) {
    case 'completed':
      return { bg: 'rgba(34, 197, 94, 0.1)', text: '#4ade80', label: 'Completado' }
    case 'processing':
      return { bg: 'rgba(234, 179, 8, 0.1)', text: '#facc15', label: 'Procesando' }
    case 'failed':
      return { bg: 'rgba(239, 68, 68, 0.1)', text: '#f87171', label: 'Error' }
    default:
      return { bg: 'rgba(113, 113, 122, 0.1)', text: '#a1a1aa', label: 'En cola' }
  }
}
</script>

<template>
  <div>

    <!-- Welcome message -->
    <div class="mb-8">
      <h2 class="text-2xl font-bold text-white mb-2">
        ¡Hola! 👋
      </h2>
      <p class="text-zinc-400">
        Aquí tienes un resumen de tu actividad.
      </p>
    </div>

    <!-- Stats Grid -->
    <div class="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
      <div
        v-for="stat in stats"
        :key="stat.label"
        class="glass-panel p-5 relative overflow-hidden group"
      >
        <div class="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
          <UIcon :name="stat.icon" class="w-16 h-16" :style="{ color: stat.color }" />
        </div>
        
        <div class="relative z-10">
          <div class="flex items-center gap-3 mb-3">
            <div
              class="w-10 h-10 rounded-lg flex items-center justify-center border border-white/5"
              :style="{ background: stat.bg }"
            >
              <UIcon
                :name="stat.icon"
                class="w-5 h-5"
                :style="{ color: stat.color }"
              />
            </div>
            <div v-if="stat.trend" class="flex items-center gap-1 text-xs px-2 py-1 rounded-full bg-white/5">
              <UIcon
                :name="stat.trend.direction === 'up' ? 'i-lucide-trending-up' : 'i-lucide-trending-down'"
                class="w-3 h-3"
                :class="stat.trend.direction === 'up' ? 'text-emerald-400' : 'text-red-400'"
              />
              <span class="text-emerald-400">{{ stat.trend.value }}</span>
            </div>
          </div>
          <div class="text-2xl font-bold text-white mb-1">
            {{ stat.value }}
          </div>
          <div class="text-sm text-zinc-500">
            {{ stat.label }}
          </div>
        </div>
      </div>
    </div>

    <!-- Quick Actions & Recent Jobs -->
    <div class="grid lg:grid-cols-3 gap-6">
      <!-- Quick Actions -->
      <div class="lg:col-span-1">
        <div class="glass-panel p-6 h-full">
          <h3 class="font-semibold text-white mb-6 flex items-center gap-2">
            <UIcon name="i-lucide-zap" class="w-4 h-4 text-amber-400" />
            Acciones Rápidas
          </h3>
          <div class="space-y-3">
            <NuxtLink :to="localePath('/app/studio')">
              <button class="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-xl font-medium text-white shadow-lg transition-all hover:-translate-y-0.5" style="background: linear-gradient(135deg, #6366f1 0%, #4f46e5 100%); box-shadow: 0 4px 20px -5px rgba(99, 102, 241, 0.4);">
                <UIcon name="i-lucide-plus" class="w-5 h-5" />
                Nueva Imagen
              </button>
            </NuxtLink>
            
            <NuxtLink :to="localePath('/app/gallery')">
              <button class="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-xl font-medium text-zinc-300 border border-white/10 hover:bg-white/5 hover:text-white transition-all">
                <UIcon name="i-lucide-images" class="w-5 h-5" />
                Ver Galería
              </button>
            </NuxtLink>
            
            <NuxtLink to="/pricing">
              <button class="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-xl font-medium text-amber-400 hover:text-amber-300 hover:bg-amber-500/10 transition-all">
                <div class="w-5 h-5 rounded-full bg-amber-500/20 flex items-center justify-center">
                  <UIcon name="i-lucide-crown" class="w-3 h-3" />
                </div>
                Obtener más Créditos
              </button>
            </NuxtLink>
          </div>
          
          <div class="mt-8 pt-6 border-t border-white/5">
             <div class="p-4 rounded-xl bg-gradient-to-br from-indigo-500/10 to-violet-600/10 border border-indigo-500/20">
               <h4 class="text-sm font-medium text-white mb-1">Tip Pro</h4>
               <p class="text-xs text-zinc-400">Usa el modo "Procesamiento por lotes" para optimizar hasta 50 fotos a la vez.</p>
             </div>
          </div>
        </div>
      </div>

      <!-- Recent Jobs -->
      <div class="lg:col-span-2">
        <div class="glass-panel flex flex-col h-full">
          <div class="flex items-center justify-between p-6 border-b border-white/5">
            <h3 class="font-semibold text-white flex items-center gap-2">
              <UIcon name="i-lucide-history" class="w-4 h-4 text-indigo-400" />
              Actividad Reciente
            </h3>
            <NuxtLink :to="localePath('/app/gallery')" class="text-xs text-zinc-500 hover:text-white transition-colors">
              Ver todo
            </NuxtLink>
          </div>

          <div v-if="recentJobs.length === 0" class="p-12 text-center flex-1 flex flex-col items-center justify-center">
            <div class="w-16 h-16 mb-4 rounded-full flex items-center justify-center bg-white/5">
              <UIcon name="i-lucide-image" class="w-8 h-8 text-zinc-600" />
            </div>
            <h4 class="font-medium text-white mb-2">
              No hay imágenes aún
            </h4>
            <p class="text-sm text-zinc-500 mb-6">
              Crea tu primera imagen para verla aquí.
            </p>
            <NuxtLink :to="localePath('/app/studio')">
              <button class="py-2 px-4 rounded-lg bg-indigo-500/20 text-indigo-400 text-sm font-medium hover:bg-indigo-500/30 transition-colors">
                Crear Primera Imagen
              </button>
            </NuxtLink>
          </div>

          <div v-else class="divide-y divide-white/5">
            <div
              v-for="job in recentJobs"
              :key="job.id"
              class="flex items-center gap-4 p-4 hover:bg-white/[0.02] transition-colors group"
            >
              <!-- Thumbnail -->
              <div class="w-12 h-12 bg-white/5 rounded-lg flex items-center justify-center shrink-0 border border-white/10 group-hover:border-white/20">
                <UIcon name="i-lucide-image" class="w-6 h-6 text-zinc-600" />
              </div>

              <!-- Info -->
              <div class="flex-1 min-w-0">
                <div class="font-medium text-white truncate group-hover:text-indigo-300 transition-colors">
                  {{ job.name }}
                </div>
                <div class="text-xs text-zinc-500">
                  {{ job.mode }} • {{ formatRelativeTime(job.createdAt) }}
                </div>
              </div>

              <!-- Status -->
              <div 
                class="px-2.5 py-1 rounded-full text-xs font-medium border border-transparent"
                :style="{ background: getStatusColor(job.status).bg, color: getStatusColor(job.status).text }"
              >
                {{ getStatusColor(job.status).label }}
              </div>

              <!-- Actions -->
              <button class="p-2 text-zinc-500 hover:text-white transition-colors">
                <UIcon name="i-lucide-download" class="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
