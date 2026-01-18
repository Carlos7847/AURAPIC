<script setup lang="ts">
const { t } = useI18n()
</script>

<template>
  <section class="relative py-24 lg:py-32 overflow-hidden">
    <!-- Background -->
    <div class="absolute inset-0">
      <div class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full blur-[150px]" style="background: rgba(99, 102, 241, 0.1);" />
    </div>

    <div class="relative z-10 mx-auto max-w-4xl px-6 text-center">
      <!-- Main Card -->
      <div class="glass-card p-12 lg:p-16 glow-indigo">
        <!-- Icon -->
        <div class="inline-flex items-center justify-center w-16 h-16 rounded-2xl mb-8 shadow-lg shadow-indigo-500/30" style="background: linear-gradient(to bottom right, #6366f1, #8b5cf6);">
          <UIcon name="i-lucide-rocket" class="w-8 h-8 text-white" />
        </div>

        <!-- Content -->
        <h2 class="text-headline text-white mb-4">
          {{ t('cta.title') }}
        </h2>
        <p class="text-lg mb-10 max-w-xl mx-auto" style="color: #a1a1aa;">
          {{ t('cta.subtitle') }}
        </p>

        <!-- CTA Buttons -->
        <div class="flex flex-col sm:flex-row items-center justify-center gap-4">
          <NuxtLink to="/auth/register">
            <button class="px-8 py-4 rounded-xl font-semibold shadow-xl shadow-white/10 hover:shadow-white/20 transition-all hover:-translate-y-0.5 flex items-center gap-2 group" style="background: white; color: #18181b;">
              {{ t('cta.button') }}
              <UIcon name="i-lucide-arrow-right" class="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
            </button>
          </NuxtLink>
          <NuxtLink to="/pricing">
            <button class="px-8 py-4 rounded-xl border border-white/20 text-white font-medium hover:bg-white/5 transition-all">
              Ver Precios
            </button>
          </NuxtLink>
        </div>

        <!-- Social proof -->
        <div class="mt-12 pt-8 border-t border-white/10">
          <div class="flex items-center justify-center gap-8 flex-wrap">
            <div class="flex items-center gap-2">
              <div class="flex -space-x-2">
                <div class="w-8 h-8 rounded-full border-2 flex items-center justify-center" style="background: #3f3f46; border-color: #27272a;">
                  <UIcon name="i-lucide-user" class="w-4 h-4" style="color: #a1a1aa;" />
                </div>
                <div class="w-8 h-8 rounded-full border-2 flex items-center justify-center" style="background: #3f3f46; border-color: #27272a;">
                  <UIcon name="i-lucide-user" class="w-4 h-4" style="color: #a1a1aa;" />
                </div>
                <div class="w-8 h-8 rounded-full border-2 flex items-center justify-center" style="background: #3f3f46; border-color: #27272a;">
                  <UIcon name="i-lucide-user" class="w-4 h-4" style="color: #a1a1aa;" />
                </div>
              </div>
              <span class="text-sm" style="color: #71717a;">+2.5K usuarios activos</span>
            </div>
            <div class="flex items-center gap-2">
              <div class="flex">
                <UIcon v-for="i in 5" :key="i" name="i-lucide-star" class="w-4 h-4" style="color: #eab308;" />
              </div>
              <span class="text-sm" style="color: #71717a;">4.9/5 valoración</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
