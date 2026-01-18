<script setup lang="ts">
const { t } = useI18n()
</script>

<template>
  <section class="relative min-h-[90vh] flex items-center overflow-hidden bg-[var(--bg-app)]">
    <!-- Background Effects -->
    <div class="absolute inset-0 opacity-30 dark:opacity-20" style="background-image: radial-gradient(var(--text-tertiary) 1px, transparent 1px); background-size: 32px 32px;"></div>
    
    <!-- Gradient orbs (Theme aware) -->
    <div class="absolute top-1/4 left-1/4 w-[500px] h-[500px] rounded-full blur-[120px] bg-[var(--color-accent-glow)]" />
    <div class="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] rounded-full blur-[100px] bg-[var(--color-accent-subtle)]" />

    <div class="relative z-10 mx-auto max-w-7xl px-6 py-24 lg:py-32 w-full">
      <div class="grid lg:grid-cols-2 gap-16 items-center">
        <!-- Content -->
        <div>
          <!-- Badge -->
          <div class="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-panel-transparent)] mb-8 shadow-sm">
            <span class="w-2 h-2 rounded-full bg-[var(--color-accent)] animate-pulse" />
            <span class="text-sm font-medium text-[var(--text-secondary)]">{{ t('hero.badge') }}</span>
          </div>

          <!-- Title -->
          <h1 class="text-display text-[var(--text-primary)] mb-6 font-bold text-5xl tracking-tight leading-tight">
            {{ t('hero.title') }}
            <br />
            <span class="text-gradient">{{ t('hero.titleHighlight') }}</span>
          </h1>

          <!-- Subtitle -->
          <p class="text-lg mb-10 max-w-lg leading-relaxed text-[var(--text-secondary)]">
            {{ t('hero.subtitle') }}
          </p>

          <!-- CTAs -->
          <div class="flex flex-wrap gap-4 mb-16">
            <NuxtLink to="/auth/register">
              <button class="btn-primary group">
                {{ t('hero.cta.primary') }}
                <UIcon name="i-lucide-arrow-right" class="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
              </button>
            </NuxtLink>
            <a href="#how-it-works">
              <button class="btn-secondary">
                <UIcon name="i-lucide-play-circle" class="w-4 h-4" />
                {{ t('hero.cta.secondary') }}
              </button>
            </a>
          </div>

          <!-- Stats Grid -->
          <div class="grid grid-cols-3 gap-4">
            <!-- Stat 1 -->
            <div class="glass-panel p-4 text-center">
              <div class="stat-number text-gradient text-2xl font-bold">15K+</div>
              <div class="text-sm mt-1 text-[var(--text-secondary)]">Imágenes procesadas</div>
              <div class="text-xs text-[var(--text-tertiary)]">este mes</div>
            </div>
            <!-- Stat 2 -->
            <div class="glass-panel p-4 text-center">
              <div class="stat-number text-gradient text-2xl font-bold">&lt;10s</div>
              <div class="text-sm mt-1 text-[var(--text-secondary)]">Tiempo promedio</div>
              <div class="text-xs text-[var(--text-tertiary)]">por imagen</div>
            </div>
            <!-- Stat 3 -->
            <div class="glass-panel p-4 text-center">
              <div class="stat-number text-gradient text-2xl font-bold">98%</div>
              <div class="text-sm mt-1 text-[var(--text-secondary)]">Satisfacción</div>
              <div class="text-xs text-[var(--text-tertiary)]">de usuarios</div>
            </div>
          </div>
        </div>

        <!-- Hero Visual - Bento Grid Demo -->
        <div class="relative hidden lg:block">
          <div class="glass-card p-6">
            <!-- Browser Chrome -->
            <div class="flex items-center gap-3 mb-6 pb-4 border-b border-[var(--border-subtle)]">
              <div class="flex gap-1.5">
                <div class="w-3 h-3 rounded-full bg-red-400/80" />
                <div class="w-3 h-3 rounded-full bg-amber-400/80" />
                <div class="w-3 h-3 rounded-full bg-green-400/80" />
              </div>
              <div class="flex-1 rounded-lg px-4 py-2 text-xs font-mono bg-[var(--bg-app)] text-[var(--text-tertiary)] border border-[var(--border-subtle)]">
                aurapic.com/studio
              </div>
            </div>

            <!-- Bento Demo Grid -->
            <div class="grid grid-cols-2 gap-4">
              <!-- Before -->
              <div class="relative rounded-xl overflow-hidden border border-[var(--border-subtle)] bg-[var(--bg-app)]">
                <div class="aspect-square flex items-center justify-center relative">
                  <!-- Checkerboard pattern -->
                  <div class="absolute inset-0 opacity-10" style="background-image: linear-gradient(45deg, var(--text-tertiary) 25%, transparent 25%), linear-gradient(-45deg, var(--text-tertiary) 25%, transparent 25%), linear-gradient(45deg, transparent 75%, var(--text-tertiary) 75%), linear-gradient(-45deg, transparent 75%, var(--text-tertiary) 75%); background-size: 20px 20px; background-position: 0 0, 0 10px, 10px -10px, -10px 0px;" />
                  <UIcon name="i-lucide-package" class="w-16 h-16 relative z-10 text-[var(--text-tertiary)]" />
                </div>
                <div class="absolute top-3 left-3">
                  <span class="px-2 py-1 rounded-md text-xs font-medium backdrop-blur-sm bg-[var(--bg-panel-transparent)] text-[var(--text-secondary)] border border-[var(--border-subtle)]">
                    Original
                  </span>
                </div>
              </div>

              <!-- After -->
              <div class="relative rounded-xl overflow-hidden border border-[var(--color-accent)] bg-[var(--color-accent-subtle)]">
                <div class="aspect-square flex items-center justify-center">
                  <UIcon name="i-lucide-sparkles" class="w-16 h-16 text-[var(--color-accent)]" />
                </div>
                <div class="absolute top-3 left-3">
                  <span class="px-2 py-1 rounded-md text-xs font-medium backdrop-blur-sm bg-[var(--color-accent-glow)] text-[var(--color-accent)] border border-[var(--color-accent-subtle)]">
                    Procesado
                  </span>
                </div>
              </div>

              <!-- Status bar -->
              <div class="col-span-2 glass-panel p-4 flex items-center justify-between shadow-sm">
                <div class="flex items-center gap-3">
                  <div class="w-10 h-10 rounded-xl flex items-center justify-center bg-green-500/10 dark:bg-green-500/20">
                    <UIcon name="i-lucide-check-circle" class="w-5 h-5 text-green-600 dark:text-green-500" />
                  </div>
                  <div>
                    <div class="text-sm font-medium text-[var(--text-primary)]">Procesamiento completado</div>
                    <div class="text-xs text-[var(--text-tertiary)]">8.2 segundos • E-commerce Pro</div>
                  </div>
                </div>
                <button class="px-4 py-2 rounded-lg text-sm font-medium transition-colors bg-[var(--color-accent-subtle)] text-[var(--color-accent)] hover:bg-[var(--color-accent-glow)]">
                  Descargar
                </button>
              </div>
            </div>
          </div>

          <!-- Floating elements -->
          <div class="absolute -top-4 -right-4 glass-panel p-3 animate-float shadow-lg">
            <div class="flex items-center gap-2">
              <div class="w-8 h-8 rounded-lg flex items-center justify-center bg-amber-500/10">
                <UIcon name="i-lucide-zap" class="w-4 h-4 text-amber-500" />
              </div>
              <div class="text-xs">
                <div class="font-medium text-[var(--text-primary)]">Ultra rápido</div>
                <div class="text-[var(--text-tertiary)]">&lt;10s promedio</div>
              </div>
            </div>
          </div>

          <div class="absolute -bottom-4 -left-4 glass-panel p-3 animate-float shadow-lg" style="animation-delay: 1s;">
            <div class="flex items-center gap-2">
              <div class="w-8 h-8 rounded-lg flex items-center justify-center bg-green-500/10">
                <UIcon name="i-lucide-shield-check" class="w-4 h-4 text-green-500" />
              </div>
              <div class="text-xs">
                <div class="font-medium text-[var(--text-primary)]">4K Calidad</div>
                <div class="text-[var(--text-tertiary)]">Sin pérdida</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
