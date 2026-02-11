<script setup lang="ts">
import type { CreditPackage } from "~/composables/usePayments";
import { formatPrice, pricePerCredit } from "~/constants/pricing";

interface Props {
  pkg: CreditPackage;
  processing: boolean;
}

const props = defineProps<Props>();
const emit = defineEmits<{
  buy: [pkg: CreditPackage];
}>();

const isPopular = computed(() => props.pkg.metadata?.popular ?? false);
</script>

<template>
  <div
    :class="[
      'p-8 flex flex-col relative rounded-2xl border transition-all duration-300',
      isPopular
        ? 'bg-black text-white border-black shadow-2xl scale-[1.02] z-10'
        : 'bg-white border-gray-200 hover:border-gray-300 hover:shadow-lg',
    ]"
  >
    <!-- Popular Badge -->
    <div
      v-if="isPopular"
      class="absolute -top-3 left-1/2 -translate-x-1/2 bg-gradient-to-r from-amber-400 to-yellow-500 text-black text-[10px] font-bold px-4 py-1.5 uppercase tracking-widest rounded-full shadow-lg"
    >
      ⭐ Recomendado
    </div>

    <!-- Plan Name -->
    <h3
      :class="[
        'text-sm font-bold uppercase mb-3 tracking-widest',
        isPopular ? 'text-white/70' : 'text-gray-500',
      ]"
    >
      {{ pkg.name }}
    </h3>

    <!-- Credits -->
    <div class="flex items-baseline gap-2 mb-1">
      <span
        :class="[
          'text-5xl font-black tracking-tighter',
          isPopular ? 'text-white' : 'text-black',
        ]"
      >
        {{ pkg.credits }}
      </span>
      <span
        :class="[
          'text-sm font-medium uppercase tracking-wider',
          isPopular ? 'text-white/50' : 'text-gray-400',
        ]"
      >
        créditos
      </span>
    </div>

    <!-- Price -->
    <div class="flex items-baseline gap-1 mb-6">
      <span
        :class="[
          'text-3xl font-black tracking-tight',
          isPopular ? 'text-white' : 'text-black',
        ]"
      >
        {{ formatPrice(pkg.price, pkg.currency) }}
      </span>
    </div>

    <!-- Price per credit -->
    <p
      :class="[
        'text-sm mb-8 border-b pb-8',
        isPopular
          ? 'text-white/60 border-white/10'
          : 'text-gray-400 border-gray-100',
      ]"
    >
      {{ formatPrice(Number(pricePerCredit(pkg)), pkg.currency) }} por crédito
      <span
        v-if="pkg.metadata?.discount"
        class="ml-2 px-2 py-0.5 text-xs font-bold uppercase rounded-full"
        :class="
          isPopular
            ? 'bg-amber-400/20 text-amber-400'
            : 'bg-green-50 text-green-600'
        "
      >
        -{{ Math.round(pkg.metadata.discount * 100) }}%
      </span>
    </p>

    <ul class="flex-grow space-y-4 mb-10">
      <li
        v-for="feature in pkg.features || []"
        :key="feature"
        :class="[
          'flex items-start gap-3 text-sm font-medium',
          isPopular ? 'text-white/80' : 'text-gray-600',
        ]"
      >
        <UIcon
          name="i-lucide-check-circle"
          :class="[
            'w-4 h-4 mt-0.5 flex-shrink-0',
            isPopular ? 'text-amber-400' : 'text-green-500',
          ]"
        />
        {{ feature }}
      </li>
    </ul>

    <!-- CTA Button -->
    <slot name="cta">
      <button
        :disabled="processing"
        :class="[
          'w-full py-3.5 font-bold text-sm uppercase tracking-wider rounded-xl transition-all duration-300 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed',
          isPopular
            ? 'bg-gradient-to-r from-amber-400 to-yellow-500 text-black hover:from-amber-500 hover:to-yellow-600 shadow-lg hover:shadow-xl'
            : 'bg-black text-white hover:bg-gray-800',
        ]"
        @click="emit('buy', pkg)"
      >
        <UIcon
          v-if="processing"
          name="i-lucide-loader-2"
          class="w-4 h-4 animate-spin"
        />
        {{ processing ? "Procesando..." : "Comprar Ahora" }}
      </button>
    </slot>
  </div>
</template>
