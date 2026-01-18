<script setup lang="ts">
definePageMeta({
  layout: 'dashboard'
})

useSeoMeta({
  title: 'Galería',
  robots: 'noindex'
})

const localePath = useLocalePath()

// Filter state
const statusFilter = ref('all')
const sortBy = ref('newest')

// Mock gallery data - TODO: Replace with API
const allImages = ref([
  {
    id: '1',
    name: 'producto-zapatos-001.jpg',
    originalUrl: null,
    resultUrl: null,
    mode: 'E-commerce Pro',
    status: 'completed',
    createdAt: new Date(Date.now() - 1000 * 60 * 30)
  },
  {
    id: '2',
    name: 'bolso-cuero-marron.png',
    originalUrl: null,
    resultUrl: null,
    mode: 'E-commerce Pro',
    status: 'completed',
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 2)
  },
  {
    id: '3',
    name: 'reloj-elegante.jpg',
    originalUrl: null,
    resultUrl: null,
    mode: 'E-commerce Pro',
    status: 'processing',
    createdAt: new Date(Date.now() - 1000 * 60 * 5)
  },
  {
    id: '4',
    name: 'gafas-sol-premium.jpg',
    originalUrl: null,
    resultUrl: null,
    mode: 'E-commerce Pro',
    status: 'completed',
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24)
  },
  {
    id: '5',
    name: 'camiseta-blanca.png',
    originalUrl: null,
    resultUrl: null,
    mode: 'E-commerce Pro',
    status: 'failed',
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 48)
  },
  {
    id: '6',
    name: 'auriculares-wireless.jpg',
    originalUrl: null,
    resultUrl: null,
    mode: 'E-commerce Pro',
    status: 'completed',
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 72)
  }
])

// Filtered and sorted images
const filteredImages = computed(() => {
  let images = [...allImages.value]

  // Filter by status
  if (statusFilter.value !== 'all') {
    images = images.filter(img => img.status === statusFilter.value)
  }

  // Sort
  if (sortBy.value === 'newest') {
    images.sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime())
  } else {
    images.sort((a, b) => a.createdAt.getTime() - b.createdAt.getTime())
  }

  return images
})

// Selected image for modal
const selectedImage = ref<typeof allImages.value[0] | null>(null)
const isPreviewOpen = ref(false)

function openPreview(image: typeof allImages.value[0]) {
  selectedImage.value = image
  isPreviewOpen.value = true
}

function closePreview() {
  isPreviewOpen.value = false
  selectedImage.value = null
}

function formatDate(date: Date) {
  return date.toLocaleDateString('es-ES', {
    day: 'numeric',
    month: 'short',
    hour: '2-digit',
    minute: '2-digit'
  })
}

function getStatusConfig(status: string) {
  switch (status) {
    case 'completed':
      return { label: 'Completado', color: '#4ade80', bg: 'rgba(34, 197, 94, 0.1)', icon: 'i-lucide-check-circle' }
    case 'processing':
      return { label: 'Procesando', color: '#facc15', bg: 'rgba(234, 179, 8, 0.1)', icon: 'i-lucide-loader-2' }
    case 'failed':
      return { label: 'Error', color: '#f87171', bg: 'rgba(239, 68, 68, 0.1)', icon: 'i-lucide-x-circle' }
    default:
      return { label: 'En cola', color: '#a1a1aa', bg: 'rgba(113, 113, 122, 0.1)', icon: 'i-lucide-clock' }
  }
}

function downloadImage(image: typeof allImages.value[0]) {
  // TODO: Implement actual download
  console.log('Downloading:', image.name)
}

function deleteImage(image: typeof allImages.value[0]) {
  // TODO: Implement actual delete with confirmation
  console.log('Deleting:', image.id)
  allImages.value = allImages.value.filter(img => img.id !== image.id)
  closePreview()
}

function retryImage(image: typeof allImages.value[0]) {
  // TODO: Implement retry processing
  console.log('Retrying:', image.id)
}
</script>

<template>
  <div>

    <!-- Header with filters -->
    <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
      <div>
        <h2 class="text-xl font-semibold text-white">
          Tus Imágenes
        </h2>
        <p class="text-sm text-zinc-500">
          {{ filteredImages.length }} imagen{{ filteredImages.length !== 1 ? 'es' : '' }}
        </p>
      </div>

      <div class="flex flex-wrap items-center gap-3">
        <!-- Status filter -->
        <div class="relative">
          <select
            v-model="statusFilter"
            class="appearance-none bg-zinc-900 border border-white/10 rounded-lg px-4 py-2 pr-8 text-sm text-white focus:outline-none focus:border-indigo-500 cursor-pointer"
          >
            <option value="all">Todas</option>
            <option value="completed">Completadas</option>
            <option value="processing">Procesando</option>
            <option value="failed">Con Error</option>
          </select>
          <UIcon name="i-lucide-chevron-down" class="absolute right-3 top-2.5 w-4 h-4 text-zinc-500 pointer-events-none" />
        </div>

        <!-- Sort -->
        <div class="relative">
          <select
            v-model="sortBy"
            class="appearance-none bg-zinc-900 border border-white/10 rounded-lg px-4 py-2 pr-8 text-sm text-white focus:outline-none focus:border-indigo-500 cursor-pointer"
          >
            <option value="newest">Más recientes</option>
            <option value="oldest">Más antiguas</option>
          </select>
          <UIcon name="i-lucide-chevron-down" class="absolute right-3 top-2.5 w-4 h-4 text-zinc-500 pointer-events-none" />
        </div>

        <!-- New image button -->
        <NuxtLink :to="localePath('/app/studio')">
          <button class="flex items-center gap-2 px-4 py-2 rounded-lg bg-indigo-500/10 text-indigo-400 text-sm font-medium hover:bg-indigo-500/20 transition-colors border border-indigo-500/20">
            <UIcon name="i-lucide-plus" class="w-4 h-4" />
            Nueva
          </button>
        </NuxtLink>
      </div>
    </div>

    <!-- Empty state -->
    <div
      v-if="filteredImages.length === 0"
      class="glass-panel p-16 text-center"
    >
      <div class="w-20 h-20 mx-auto mb-6 bg-white/5 rounded-full flex items-center justify-center">
        <UIcon name="i-lucide-images" class="w-10 h-10 text-zinc-600" />
      </div>
      <h3 class="text-lg font-semibold text-white mb-2">
        No hay imágenes
      </h3>
      <p class="text-zinc-500 mb-8 max-w-sm mx-auto">
        {{ statusFilter === 'all' ? 'Aún no has procesado ninguna imagen. ¡Comienza ahora!' : 'No hay imágenes con este estado.' }}
      </p>
      <NuxtLink :to="localePath('/app/studio')">
        <button class="btn-primary">
          <UIcon name="i-lucide-sparkles" class="w-4 h-4" />
          Crear Primera Imagen
        </button>
      </NuxtLink>
    </div>

    <!-- Image grid -->
    <div v-else class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
      <div
        v-for="image in filteredImages"
        :key="image.id"
        class="group relative glass-panel overflow-hidden hover:bg-white/[0.04] transition-all cursor-pointer"
        @click="openPreview(image)"
      >
        <!-- Thumbnail -->
        <div class="aspect-square bg-zinc-900/50 flex items-center justify-center relative overflow-hidden">
          <UIcon name="i-lucide-image" class="w-12 h-12 text-zinc-700" />

          <!-- Status overlay -->
          <div
            v-if="image.status === 'processing'"
            class="absolute inset-0 bg-black/60 flex items-center justify-center backdrop-blur-sm"
          >
            <div class="text-center text-white">
              <UIcon name="i-lucide-loader-2" class="w-8 h-8 animate-spin mx-auto mb-2 text-indigo-400" />
              <span class="text-sm font-medium">Procesando...</span>
            </div>
          </div>

          <!-- Hover overlay -->
          <div class="absolute inset-0 bg-black/60 backdrop-blur-[2px] transition-all opacity-0 group-hover:opacity-100 flex items-center justify-center gap-2">
             <button title="Ver" class="p-2 rounded-full bg-white/10 hover:bg-white/20 transition-colors text-white">
               <UIcon name="i-lucide-eye" class="w-5 h-5" />
             </button>
             <button title="Descargar" class="p-2 rounded-full bg-white/10 hover:bg-white/20 transition-colors text-white" @click.stop="downloadImage(image)">
               <UIcon name="i-lucide-download" class="w-5 h-5" />
             </button>
          </div>
        </div>

        <!-- Info -->
        <div class="p-4 border-t border-white/5">
          <p class="text-sm font-medium text-white truncate mb-2">
            {{ image.name }}
          </p>
          <div class="flex items-center justify-between">
            <span class="text-xs text-zinc-500">{{ formatDate(image.createdAt) }}</span>
            <span 
              class="px-2 py-0.5 rounded-full text-[10px] font-medium flex items-center gap-1"
              :style="{ background: getStatusConfig(image.status).bg, color: getStatusConfig(image.status).color }"
            >
              {{ getStatusConfig(image.status).label }}
            </span>
          </div>
        </div>
      </div>
    </div>

    <!-- Preview Modal -->
    <UModal v-model:open="isPreviewOpen" fullscreen>
      <template #content>
        <div v-if="selectedImage" class="h-full flex flex-col bg-zinc-950 text-white">
          <!-- Header -->
          <div class="flex items-center justify-between p-6 border-b border-white/10">
            <div>
              <h3 class="text-lg font-semibold text-white">
                {{ selectedImage.name }}
              </h3>
              <p class="text-sm text-zinc-500">
                {{ selectedImage.mode }} • {{ formatDate(selectedImage.createdAt) }}
              </p>
            </div>
            <div class="flex items-center gap-4">
               <span 
                  class="px-3 py-1 rounded-full text-xs font-medium flex items-center gap-1.5"
                  :style="{ background: getStatusConfig(selectedImage.status).bg, color: getStatusConfig(selectedImage.status).color }"
                >
                  <UIcon :name="getStatusConfig(selectedImage.status).icon" class="w-3.5 h-3.5" :class="selectedImage.status === 'processing' && 'animate-spin'" />
                  {{ getStatusConfig(selectedImage.status).label }}
                </span>
                
              <button 
                class="p-2 rounded-lg hover:bg-white/10 text-zinc-400 hover:text-white transition-colors"
                @click="closePreview"
              >
                <UIcon name="i-lucide-x" class="w-6 h-6" />
              </button>
            </div>
          </div>

          <!-- Image preview -->
          <div class="flex-1 bg-zinc-900/50 flex items-center justify-center p-8 relative overflow-hidden">
             <!-- Background pattern -->
             <div class="absolute inset-0 opacity-10" style="background-image: linear-gradient(45deg, #27272a 25%, transparent 25%), linear-gradient(-45deg, #27272a 25%, transparent 25%), linear-gradient(45deg, transparent 75%, #27272a 75%), linear-gradient(-45deg, transparent 75%, #27272a 75%); background-size: 20px 20px; background-position: 0 0, 0 10px, 10px -10px, -10px 0px;" />
             
            <UIcon name="i-lucide-image" class="w-32 h-32 text-zinc-800 relative z-10" />
          </div>

          <!-- Footer/Actions -->
          <div class="p-6 border-t border-white/10 bg-zinc-950 flex justify-between items-center">
            <button
              class="text-red-400 hover:text-red-300 hover:bg-red-500/10 px-4 py-2 rounded-lg transition-colors text-sm font-medium flex items-center gap-2"
              @click="deleteImage(selectedImage)"
            >
              <UIcon name="i-lucide-trash-2" class="w-4 h-4" />
              Eliminar
            </button>
            <div class="flex gap-3">
              <button
                v-if="selectedImage.status === 'failed'"
                class="px-4 py-2 rounded-lg border border-white/10 text-white hover:bg-white/5 transition-colors text-sm font-medium flex items-center gap-2"
                @click="retryImage(selectedImage)"
              >
                <UIcon name="i-lucide-refresh-cw" class="w-4 h-4" />
                Reintentar
              </button>
              <button
                v-if="selectedImage.status === 'completed'"
                class="px-6 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white transition-colors text-sm font-medium flex items-center gap-2 shadow-lg shadow-indigo-500/20"
                @click="downloadImage(selectedImage)"
              >
                <UIcon name="i-lucide-download" class="w-4 h-4" />
                Descargar
              </button>
            </div>
          </div>
        </div>
      </template>
    </UModal>
  </div>
</template>
