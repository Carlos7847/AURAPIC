<script setup lang="ts">
const { t } = useI18n()

const features = [
  {
    icon: 'i-lucide-layers',
    title: 'Fondo Profesional',
    description: 'Elimina fondos desordenados automáticamente. Fondo blanco puro o transparente con un clic.',
    iconBg: 'rgba(59, 130, 246, 0.1)',
    iconColor: '#60a5fa'
  },
  {
    icon: 'i-lucide-sun',
    title: 'Iluminación Perfecta',
    description: 'Corrección automática de exposición y balance de blancos para fotos uniformes.',
    iconBg: 'rgba(245, 158, 11, 0.1)',
    iconColor: '#fbbf24'
  },
  {
    icon: 'i-lucide-zap',
    title: 'Resultados Instantáneos',
    description: 'Procesamiento ultra rápido con IA de última generación. Menos de 10 segundos por imagen.',
    iconBg: 'rgba(139, 92, 246, 0.1)',
    iconColor: '#a78bfa'
  },
  {
    icon: 'i-lucide-maximize',
    title: 'Alta Resolución',
    description: 'Descarga en 4K sin pérdida de calidad. Perfecto para impresión y catálogos.',
    iconBg: 'rgba(16, 185, 129, 0.1)',
    iconColor: '#34d399'
  },
  {
    icon: 'i-lucide-copy',
    title: 'Procesamiento por Lotes',
    description: 'Procesa cientos de imágenes a la vez. Mantén consistencia en todo tu catálogo.',
    iconBg: 'rgba(236, 72, 153, 0.1)',
    iconColor: '#f472b6',
    comingSoon: true
  },
  {
    icon: 'i-lucide-code',
    title: 'API para Desarrolladores',
    description: 'Integra AuraPic directamente en tu flujo de trabajo con nuestra REST API.',
    iconBg: 'rgba(6, 182, 212, 0.1)',
    iconColor: '#22d3ee',
    comingSoon: true
  }
]
</script>

<template>
  <section id="features" class="relative py-24 lg:py-32 bg-[var(--bg-app)]">
    <!-- Background -->
    <div class="absolute inset-0 opacity-30 dark:opacity-20 bg-mesh-pattern" />
    
    <div class="relative z-10 mx-auto max-w-7xl px-6">
      <!-- Header -->
      <div class="text-center mb-16">
        <div class="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-panel-transparent)] mb-6 shadow-sm">
          <UIcon name="i-lucide-sparkles" class="w-4 h-4 text-[var(--color-accent)]" />
          <span class="text-sm font-medium text-[var(--text-secondary)]">{{ t('features.badge') }}</span>
        </div>
        <h2 class="text-headline text-[var(--text-primary)] mb-4">
          {{ t('features.title') }}
        </h2>
        <p class="text-lg max-w-2xl mx-auto text-[var(--text-secondary)]">
          {{ t('features.subtitle') }}
        </p>
      </div>

      <!-- Bento Grid -->
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        <div
          v-for="(feature, i) in features"
          :key="i"
          class="glass-panel hover:-translate-y-1 hover:shadow-lg p-6 transition-all duration-300"
        >
          <!-- Icon -->
          <div 
            class="w-12 h-12 rounded-xl flex items-center justify-center mb-4 border border-[var(--border-subtle)]"
            :style="{ background: feature.iconBg }"
          >
            <UIcon :name="feature.icon" class="w-6 h-6" :style="{ color: feature.iconColor }" />
          </div>

          <!-- Content -->
          <h3 class="text-lg font-semibold text-[var(--text-primary)] mb-2 flex items-center gap-2">
            {{ feature.title }}
            <span
              v-if="feature.comingSoon"
              class="px-2 py-0.5 rounded-md text-xs font-medium bg-amber-500/10 text-amber-500 border border-amber-500/20"
            >
              Próximamente
            </span>
          </h3>
          <p class="leading-relaxed text-sm text-[var(--text-secondary)]">
            {{ feature.description }}
          </p>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.bg-mesh-pattern {
  background-image: 
    linear-gradient(var(--border-subtle) 1px, transparent 1px),
    linear-gradient(90deg, var(--border-subtle) 1px, transparent 1px);
  background-size: 40px 40px;
}
</style>
