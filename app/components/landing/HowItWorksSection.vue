<script setup lang="ts">
const { t } = useI18n()

const steps = [
  {
    number: '01',
    title: 'Sube tu imagen',
    description: 'Arrastra y suelta cualquier foto de producto. Aceptamos JPG, PNG y WebP hasta 10MB.',
    icon: 'i-lucide-upload-cloud'
  },
  {
    number: '02',
    title: 'IA procesa',
    description: 'Nuestra IA analiza, elimina el fondo y optimiza la iluminación automáticamente.',
    icon: 'i-lucide-cpu'
  },
  {
    number: '03',
    title: 'Descarga perfecto',
    description: 'Obtén tu imagen profesional en segundos. Lista para tu tienda online.',
    icon: 'i-lucide-download'
  }
]
</script>

<template>
  <section id="how-it-works" class="relative py-24 lg:py-32 overflow-hidden">
    <!-- Background -->
    <div class="absolute inset-0" style="background: linear-gradient(to bottom, transparent, rgba(24, 24, 27, 0.5), transparent);" />

    <div class="relative z-10 mx-auto max-w-7xl px-6">
      <!-- Header -->
      <div class="text-center mb-20">
        <div class="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 mb-6">
          <UIcon name="i-lucide-workflow" class="w-4 h-4 text-indigo-400" />
          <span class="text-sm" style="color: #d4d4d8;">{{ t('howItWorks.badge') }}</span>
        </div>
        <h2 class="text-headline text-white mb-4">
          {{ t('howItWorks.title') }}
        </h2>
        <p class="text-lg max-w-2xl mx-auto" style="color: #a1a1aa;">
          {{ t('howItWorks.subtitle') }}
        </p>
      </div>

      <!-- Steps -->
      <div class="grid lg:grid-cols-3 gap-8 lg:gap-6 mb-16">
        <div
          v-for="(step, i) in steps"
          :key="i"
          class="relative group"
        >
          <!-- Card -->
          <div class="glass-card p-8 text-center h-full flex flex-col items-center">
            <!-- Step number -->
            <div class="mb-6">
              <span class="inline-flex items-center justify-center w-14 h-14 rounded-2xl border text-xl font-bold text-gradient" style="background: linear-gradient(to bottom right, rgba(99, 102, 241, 0.1), rgba(139, 92, 246, 0.1)); border-color: rgba(99, 102, 241, 0.2);">
                {{ step.number }}
              </span>
            </div>

            <!-- Icon -->
            <div class="relative w-16 h-16 mx-auto mb-6">
              <div class="w-full h-full rounded-2xl border border-white/10 flex items-center justify-center group-hover:border-indigo-500/30 transition-colors" style="background: #27272a;">
                <UIcon
                  :name="step.icon"
                  class="w-8 h-8 group-hover:text-indigo-400 transition-colors"
                  style="color: #71717a;"
                />
              </div>
            </div>

            <!-- Content -->
            <h3 class="text-xl font-semibold text-white mb-3">
              {{ step.title }}
            </h3>
            <p class="leading-relaxed text-sm flex-1" style="color: #a1a1aa;">
              {{ step.description }}
            </p>
          </div>

          <!-- Arrow (desktop) -->
          <div
            v-if="i < steps.length - 1"
            class="hidden lg:flex absolute top-1/2 -right-3 w-6 h-6 items-center justify-center -translate-y-1/2 z-10"
          >
            <UIcon name="i-lucide-chevron-right" class="w-4 h-4" style="color: #52525b;" />
          </div>
        </div>
      </div>

      <!-- CTA -->
      <div class="text-center">
        <NuxtLink to="/auth/register">
          <button class="btn-primary">
            {{ t('howItWorks.cta') }}
            <UIcon name="i-lucide-arrow-right" class="w-4 h-4" />
          </button>
        </NuxtLink>
      </div>
    </div>
  </section>
</template>
