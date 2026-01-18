<script setup lang="ts">
const { t } = useI18n()

const isYearly = ref(false)

const plans = computed(() => [
  {
    key: 'free',
    name: 'Starter',
    description: 'Perfecto para probar',
    price: '0',
    period: 'gratis siempre',
    cta: 'Comenzar Gratis',
    features: [
      '10 créditos/mes',
      'Modo E-commerce básico',
      'Descarga en HD',
      'Soporte por email'
    ],
    highlighted: false
  },
  {
    key: 'pro',
    name: 'Pro',
    description: 'Para vendedores serios',
    price: isYearly.value ? '15.99' : '19.99',
    period: isYearly.value ? '/mes (anual)' : '/mes',
    cta: 'Empezar con Pro',
    features: [
      '100 créditos/mes',
      'Todos los modos de IA',
      'Descarga en 4K',
      'Soporte prioritario',
      'Procesamiento por lotes'
    ],
    highlighted: true,
    badge: 'Popular'
  },
  {
    key: 'business',
    name: 'Business',
    description: 'Para equipos y agencias',
    price: isYearly.value ? '39.99' : '49.99',
    period: isYearly.value ? '/mes (anual)' : '/mes',
    cta: 'Contactar Ventas',
    features: [
      '500 créditos/mes',
      'Todos los modos + API',
      'Descarga en 4K',
      'Soporte dedicado 24/7',
      'Múltiples usuarios'
    ],
    highlighted: false
  }
])
</script>

<template>
  <section id="pricing" class="relative py-24 lg:py-32">
    <!-- Background -->
    <div class="absolute inset-0 bg-mesh" />
    <div class="absolute inset-0 bg-radial-indigo opacity-50" />

    <div class="relative z-10 mx-auto max-w-7xl px-6">
      <!-- Header -->
      <div class="text-center mb-16">
        <div class="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 mb-6">
          <UIcon name="i-lucide-credit-card" class="w-4 h-4 text-indigo-400" />
          <span class="text-sm" style="color: #d4d4d8;">{{ t('pricing.badge') }}</span>
        </div>
        <h2 class="text-headline text-white mb-4">
          {{ t('pricing.title') }}
        </h2>
        <p class="text-lg max-w-2xl mx-auto mb-10" style="color: #a1a1aa;">
          {{ t('pricing.subtitle') }}
        </p>

        <!-- Billing Toggle -->
        <div class="inline-flex items-center gap-1 p-1 rounded-xl border border-white/10" style="background-color: #18181b;">
          <button
            class="px-5 py-2.5 rounded-lg text-sm font-medium transition-all"
            :class="!isYearly ? 'bg-indigo-500 text-white shadow-md' : ''"
            :style="isYearly ? { color: '#a1a1aa' } : {}"
            @click="isYearly = false"
          >
            {{ t('pricing.monthly') }}
          </button>
          <button
            class="px-5 py-2.5 rounded-lg text-sm font-medium transition-all flex items-center gap-2"
            :class="isYearly ? 'bg-indigo-500 text-white shadow-md' : ''"
            :style="!isYearly ? { color: '#a1a1aa' } : {}"
            @click="isYearly = true"
          >
            {{ t('pricing.yearly') }}
            <span class="px-2 py-0.5 rounded-md text-xs font-medium" style="background: rgba(34, 197, 94, 0.2); color: #4ade80;">
              -20%
            </span>
          </button>
        </div>
      </div>

      <!-- Pricing Cards -->
      <div class="grid lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
        <div
          v-for="plan in plans"
          :key="plan.key"
          class="relative"
        >
          <!-- Highlighted glow -->
          <div
            v-if="plan.highlighted"
            class="absolute -inset-px rounded-2xl opacity-50 blur-sm"
            style="background: linear-gradient(to bottom, #6366f1, #8b5cf6);"
          />
          
          <div
            class="relative h-full rounded-2xl p-8 flex flex-col"
            :class="plan.highlighted ? '' : 'glass-panel'"
            :style="plan.highlighted ? { background: '#18181b', border: '1px solid rgba(99, 102, 241, 0.3)' } : {}"
          >
            <!-- Badge -->
            <div
              v-if="plan.badge"
              class="absolute -top-3 left-1/2 -translate-x-1/2"
            >
              <span class="px-4 py-1.5 rounded-full text-white text-xs font-semibold shadow-lg shadow-indigo-500/30" style="background: linear-gradient(to right, #6366f1, #8b5cf6);">
                {{ plan.badge }}
              </span>
            </div>

            <!-- Header -->
            <div class="mb-8" :class="plan.highlighted ? 'pt-2' : ''">
              <h3 class="text-xl font-semibold text-white mb-1">
                {{ plan.name }}
              </h3>
              <p class="text-sm" style="color: #71717a;">
                {{ plan.description }}
              </p>
            </div>

            <!-- Price -->
            <div class="mb-8">
              <div class="flex items-baseline gap-1">
                <span class="text-4xl font-bold text-white">
                  ${{ plan.price }}
                </span>
                <span class="text-sm" style="color: #71717a;">
                  {{ plan.period }}
                </span>
              </div>
            </div>

            <!-- Features -->
            <ul class="space-y-4 mb-8 flex-1">
              <li
                v-for="(feature, i) in plan.features"
                :key="i"
                class="flex items-start gap-3"
              >
                <UIcon
                  name="i-lucide-check"
                  class="w-5 h-5 mt-0.5 shrink-0"
                  :style="{ color: plan.highlighted ? '#818cf8' : '#71717a' }"
                />
                <span class="text-sm" style="color: #d4d4d8;">{{ feature }}</span>
              </li>
            </ul>

            <!-- CTA -->
            <button
              class="w-full py-3 px-6 rounded-xl font-medium transition-all"
              :class="plan.highlighted ? 'btn-primary' : 'btn-secondary'"
            >
              {{ plan.cta }}
            </button>
          </div>
        </div>
      </div>

      <!-- Guarantee -->
      <div class="text-center mt-12">
        <p class="text-sm flex items-center justify-center gap-2" style="color: #71717a;">
          <UIcon name="i-lucide-shield-check" class="w-4 h-4" />
          {{ t('pricing.guarantee') }}
        </p>
      </div>
    </div>
  </section>
</template>
